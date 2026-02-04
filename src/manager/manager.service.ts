import { Injectable, NotFoundException, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Not, Brackets, SelectQueryBuilder } from 'typeorm';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { User } from 'src/entities/user.entity';
import { UserProfile } from 'src/entities/userProfile.entity';
import { UpdateUserDto } from './dto/updateUser.dto';
import { UpdateUserProfileDto } from './dto/updateUserProfile.dto';
import { Role } from 'src/entities/role.entity';
import { permission } from 'process';
import { FilterUserDto } from './dto/filterUser.dto';

interface JWTResponse {
    userID: number;
    username: string;
    iat: number;
    exp: number;
}

export interface AddUser {
    firstName: string;
    lastName: string;
}

@Injectable()
export class ManagerService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
        @InjectRepository(UserProfile)
        private userProfileRepository: Repository<UserProfile>,
        @InjectRepository(Role)
        private roleRepository: Repository<Role>,

    ) { }

    private checkValidEmail(email: string): boolean {
        return String(email).toLowerCase().match(
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        ) !== null;
    }

    private checkValidStatus(status: string): boolean {
        const validStatuses = ["active", "inactive", "blocked"];
        if (!validStatuses.includes(status)) throw new BadRequestException("Trạng thái không hợp lệ!");
        return true;
    }

    async createUser(payload: AddUser) {
        const existFirstName = await this.userProfileRepository.find({ where: { firstName: payload.firstName } });
        const email = payload.firstName + (existFirstName ? existFirstName.length + 1 : 1) + "@duckManhCompany.com";

        const newProfile = new UserProfile();
        newProfile.firstName = payload.firstName;
        newProfile.lastName = payload.lastName;

        const newUser = new User();
        newUser.email = email;
        const hashPassword = await bcrypt.hash("123456", 10);
        newUser.password = hashPassword;
        newUser.status = "active";
        newUser.userProfile = newProfile;

        return await this.userRepository.save(newUser);
    }

    async getUser(includeBlocked?: string) {
        let whereCondition: any = {};

        if (includeBlocked !== "true") {
            whereCondition.status = Not("blocked");
        }

        return await this.userRepository.find({
            where: whereCondition,
            relations: { userProfile: true },
            select: {
                id: true,
                email: true,
                status: true,
                createdAt: true,
                updatedAt: true,
                userProfile: {
                    firstName: true,
                    lastName: true,
                    age: true
                }
            }
        });
    }

    async findById(userID: number, includeBlocked?: string) {
        const user = await this.userRepository.findOneBy({ id: userID });
        if (!user) {
            const deletedUser = await this.userRepository.findOne({
                where: { id: userID },
                withDeleted: true
            });
            if (deletedUser?.deletedAt) throw new BadRequestException("User đã bị soft delete!");
            throw new NotFoundException("User không tồn tại!");
        }

        if (user.status === "blocked" && includeBlocked !== "true") {
            throw new BadRequestException("ID đã bị block!");
        }
        return user;
    }

    async findByEmail(emailLogin: string): Promise<User | null> {
        return await this.userRepository.findOneBy({ email: emailLogin });
    }

    async findByToken(payload: { token: string }): Promise<User | null> {
        const decodeJWT = jwt.decode(payload.token) as JWTResponse;
        return await this.userRepository.findOneBy({ id: decodeJWT.userID });
    }

    async softDeleteUser(inputId: number) {
        const user = await this.userRepository.findOneBy({ id: inputId });
        if (!user) throw new NotFoundException("ID không tồn tại hoặc đã bị xóa!");

        await this.userRepository.softDelete(inputId);
        return { message: "Soft delete thành công", id: inputId };
    }

    async restoreUser(inputId: number) {
        const userDeleted = await this.userRepository.findOne({
            where: { id: inputId },
            withDeleted: true
        });

        if (!userDeleted || !userDeleted.deletedAt) {
            throw new BadRequestException("ID không tồn tại hoặc chưa bị xóa!");
        }

        await this.userRepository.restore(inputId);
        return await this.userRepository.findOne({
            where: { id: inputId },
            relations: { userProfile: true }
        });
    }

    async updateUserAccount(idInput: number, payload: UpdateUserDto) {
        const user = await this.userRepository.findOne({
            where: { id: idInput }
        });

        if (!user) throw new NotFoundException("ID không tồn tại!");

        if (payload.inputEmail !== "") {
            if (!this.checkValidEmail(payload.inputEmail)) throw new BadRequestException("Email cập nhật không hợp lệ!");

            if (payload.inputEmail !== user.email) {
                const duplicate = await this.userRepository.findOneBy({ email: payload.inputEmail });
                if (duplicate) throw new BadRequestException("Email đã được sử dụng!");
                user.email = payload.inputEmail;
            }
        }

        user.password = await bcrypt.hash(payload.inputPassword, 10);
        if (payload.inputStatus !== "")
            user.status = payload.inputStatus;
        user.updatedAt = new Date();

        return await this.userRepository.save(user);
    }

    async updateUserProfile(idInput: number, payload: UpdateUserProfileDto) {
        const userProfile = await this.userProfileRepository.findOne({
            where: { id: idInput }
        });

        if (!userProfile) throw new NotFoundException("ID Profile không tồn tại!");

        if (payload.firstName) userProfile.firstName = payload.firstName;
        if (payload.lastName) userProfile.lastName = payload.lastName;
        if (payload.age !== null) userProfile.age = payload.age;
        if (payload.phoneNumber) userProfile.phoneNumber = payload.phoneNumber;
        if (payload.address) userProfile.address = payload.address;
        if (payload.dateOfBirth) userProfile.dateOfBirth = payload.dateOfBirth;

        return await this.userProfileRepository.save(userProfile);
    }

    async changeStatusUser(inputId: number, inputStatus: string) {
        const user = await this.userRepository.findOneBy({ id: inputId });
        if (!user) throw new NotFoundException("ID không tồn tại!");

        if (this.checkValidStatus(inputStatus)) {
            user.status = inputStatus;
            return await this.userRepository.save(user);
        }
    }

    async deleteUser(idInput: number) {
        const user = await this.userRepository.findOneBy({ id: idInput });
        if (!user) throw new NotFoundException("ID không tồn tại!");

        return await this.userRepository.softDelete(idInput);
    }

    async getList(page: number, limit: number) {
        const skip = (page - 1) * limit;

        const queryBuilder = this.userRepository.createQueryBuilder('user')
            .leftJoinAndSelect('user.userRoleEntity', 'userRole')
            .leftJoinAndSelect('userRole.role', 'role')
            .leftJoinAndSelect('user.userProfile', 'userProfile')
            .orderBy('user.createdAt', 'DESC')
            .skip(skip)
            .take(limit);

        const [data, total] = await queryBuilder.getManyAndCount();

        return this.formatResponse(data, total, page, limit);
    }

    async searchUsers(keyword: string, page: number, limit: number) {
        const skip = (page - 1) * limit;
        const search = keyword ? keyword.trim() : '';

        const queryBuilder = this.userRepository.createQueryBuilder('user')
            .leftJoinAndSelect('user.userRoleEntity', 'userRole')
            .leftJoinAndSelect('userRole.role', 'role')
            .leftJoinAndSelect('user.userProfile', 'userProfile');

        if (search) {
            queryBuilder.andWhere(
                new Brackets((qb) => {
                    qb.where('user.email LIKE :keyword', { keyword: `%${search}%` })
                        .orWhere('user.status LIKE :keyword', { keyword: `%${search}%` })
                        .orWhere('userProfile.firstName LIKE :keyword', { keyword: `%${search}%` })
                        .orWhere('userProfile.lastName LIKE :keyword', { keyword: `%${search}%` })
                        .orWhere('userProfile.city LIKE :keyword', { keyword: `%${search}%` })
                        .orWhere("CONCAT(userProfile.firstName, ' ', userProfile.lastName) LIKE :keyword", { keyword: `%${search}%` });
                }),
            );
        }

        queryBuilder.orderBy('user.createdAt', 'DESC')
            .skip(skip)
            .take(limit);

        const [data, total] = await queryBuilder.getManyAndCount();

        return this.formatResponse(data, total, page, limit);
    }

    async sortUsers(sortField: string, sortOrder: 'ASC' | 'DESC', page: number, limit: number) {
        const skip = (page - 1) * limit;

        const allowedSortFields = ['email', 'createdAt', 'status'];
        let field = 'user.createdAt';

        if (allowedSortFields.includes(sortField)) {
            field = `user.${sortField}`;
        } else if (sortField === 'firstName' || sortField === 'lastName') {
            field = `userProfile.${sortField}`;
        }

        const queryBuilder = this.userRepository.createQueryBuilder('user')
            .leftJoinAndSelect('user.userRoleEntity', 'userRole')
            .leftJoinAndSelect('userRole.role', 'role')
            .leftJoinAndSelect('user.userProfile', 'userProfile')
            .orderBy(field, sortOrder)
            .skip(skip)
            .take(limit);

        const [data, total] = await queryBuilder.getManyAndCount();

        return this.formatResponse(data, total, page, limit);
    }

    private formatResponse(data: User[], total: number, page: number, limit: number) {
        const lastPage = Math.ceil(total / limit);
        const nextPage = page + 1 > lastPage ? null : page + 1;
        const prevPage = page - 1 < 1 ? null : page - 1;

        return {
            data: data,
            pagination: {
                limit: limit,
                page: page,
                pages: lastPage,
                total: total,
                nextPage: nextPage,
                prevPage: prevPage
            },
        };
    }

    async seedUsers() {
        const commonPassword = await bcrypt.hash("123456", 10);

        const users: User[] = [];

        for (let i = 1; i <= 50; i++) {
            const user = new User();
            user.email = `user.test${i}@example.com`;
            user.password = commonPassword;

            user.status = i % 5 === 0 ? 'blocked' : 'active';

            const pastDate = new Date();
            pastDate.setDate(pastDate.getDate() - i);
            user.createdAt = pastDate;

            const profile = new UserProfile();
            profile.firstName = `FirstName${i}`;
            profile.lastName = `LastName${i}`;
            profile.age = 20 + (i % 30);

            const cities = ['Hà Nội', 'Đà Nẵng', 'Hồ Chí Minh', 'Cần Thơ', 'Hải Phòng'];
            profile.city = cities[i % 5];

            user.userProfile = profile;

            users.push(user);
        }
        return await this.userRepository.save(users);
    }


    async filterUsers(filterDto: FilterUserDto) {
        try {
            const { page, limit, keyword, field, order } = filterDto;

            const query = this.userRepository.createQueryBuilder('user');

            if (keyword) {
                query.andWhere(new Brackets(qb => {
                    qb.where('user.username LIKE :keyword', { keyword: `%${keyword}%` })
                        .orWhere('user.email LIKE :keyword', { keyword: `%${keyword}%` })
                }));
            }


            query.orderBy(`user.${field}`, order.toUpperCase() as 'ASC' | 'DESC');

            const skip = (page - 1) * limit;
            query.skip(skip).take(limit);

            const [data, total] = await query.getManyAndCount();

            const lastPage = Math.ceil(total / limit);
            const nextPage = page + 1 > lastPage ? null : page + 1;
            const prevPage = page - 1 < 1 ? null : page - 1;

            return {
                data: data,
                meta: {
                    total: total,
                    page: page,
                    limit: limit,
                    lastPage: lastPage,
                    nextPage: nextPage,
                    prevPage: prevPage
                }
            };

        } catch (error) {
            console.error('Error fetching users:', error);
            throw new InternalServerErrorException('Failed to fetch user list');
        }
    }
}
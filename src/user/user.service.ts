import { Not, IsNull } from "typeorm";
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { Injectable, Inject } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from "src/entities/user.entity";
import { UserProfile } from "src/entities/userProfile.entity";
import { InjectRepository } from '@nestjs/typeorm';

interface CreateUserPayload {
    firstName: string; password: string;
}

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
export class UserService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
        @InjectRepository(UserProfile)
        private userProfileRepository: Repository<UserProfile>
    ) { }

    private checkValidEmail(email: string): boolean {
        return String(email).toLowerCase().match(
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        ) !== null;
    }

    private checkValidStatus(status: string): boolean {
        const validStatuses = ["active", "inactive", "blocked"];
        if (!validStatuses.includes(status)) throw new Error("Trạng thái không hợp lệ!");
        return true;
    }

    private splitName(fullName: string) {
        const parts = fullName.trim().split(' ');
        if (parts.length === 1) return { firstName: parts[0], lastName: '' };
        const firstName = parts.pop() || '';
        const lastName = parts.join(' ');
        return { firstName, lastName };
    }


    // async createUser1(payload: CreateUserPayload) {
    //     const hashPassword = await bcrypt.hash(payload.password, 10);
    //     const newUser = new User()
    //     newUser.email = payload.firstName + "@tnw.com";
    //     newUser.password = hashPassword
    //     newUser.status = 'active'

    //     return await this.userRepository.save(newUser)
    // }

    async createUser(payload: AddUser) {
        const existFirstName = await this.userProfileRepository.find({ where: { firstName: payload.firstName } })
        const email = payload.firstName + (existFirstName ? existFirstName.length + 1 : 1) + "@duckManhCompany.com"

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
        const user = await this.userRepository.findOneBy({ id: userID })
        if (!user) {
            const deletedUser = await this.userRepository.findOne({
                where: { id: userID },
                withDeleted: true
            });
            if (deletedUser?.deletedAt) throw new Error("User đã bị soft delete!");
            throw new Error("User không tồn tại!");
        }

        if (user.status === "blocked" && includeBlocked !== "true") {
            throw new Error("ID đã bị block!");
        }
        return user;
    }

    async findByEmail(emailLogin: string): Promise<User | null> {
        return await this.userRepository.findOneBy({ email: emailLogin });
    }

    async findByToken(payload: { token: string }): Promise<User | null> {
        const decodeJWT = jwt.decode(payload.token) as JWTResponse
        console.log(decodeJWT);
        return await this.userRepository.findOneBy({ id: decodeJWT.userID });
    }

    async softDeleteUser(inputId: number) {
        const user = await this.userRepository.findOneBy({ id: inputId });
        if (!user) throw new Error("ID không tồn tại hoặc đã bị xóa!");

        await this.userRepository.softDelete(inputId);
        return { message: "Soft delete thành công", id: inputId };
    }

    async restoreUser(inputId: number) {
        const userDeleted = await this.userRepository.findOne({
            where: { id: inputId },
            withDeleted: true
        });

        if (!userDeleted || !userDeleted.deletedAt) {
            throw new Error("ID không tồn tại hoặc chưa bị xóa!");
        }

        await this.userRepository.restore(inputId);
        return await this.userRepository.findOne({
            where: { id: inputId },
            relations: { userProfile: true }
        });
    }



    // async updateUserProfile(idInput: number, payload: UpdateUserProfileDto) {
    //     const userProfile = await this.userProfileRepository.findOne({
    //         where: { id: idInput }
    //     });

    //     if ()

    //         return await this.userProfileRepository.save(userProfile);
    // }

    async changeStatusUser(inputId: number, inputStatus: string) {
        const user = await this.userRepository.findOneBy({ id: inputId });
        if (!user) throw new Error("ID không tồn tại!");

        if (this.checkValidStatus(inputStatus)) {
            user.status = inputStatus;
            return await this.userRepository.save(user);
        }
    }
}

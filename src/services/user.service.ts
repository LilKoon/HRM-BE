import { AppDataSource } from "../data-source";
import { User } from "../entities/user-entitie";
import { UserProfile } from "../entities/userProfile-entite";
import { Not, IsNull } from "typeorm";
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';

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
    firstName: string; //NgoDucManh ==>Manh19210@congrtyacbcg.com 123456
    lastName: string;
}

export class UserService {
    private userRepository = AppDataSource.getRepository(User);
    private userProfileRepository = AppDataSource.getRepository(UserProfile);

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


    async createUser(payload: CreateUserPayload) {
        const hashPassword = await bcrypt.hash(payload.password, 10);
        const newUser = new User()
        newUser.email = payload.firstName + "@tnw.com";
        newUser.password = hashPassword
        newUser.status = 'active'

        return await this.userRepository.save(newUser)
    }

    //1.Nhap userProfile
    //2.Tu userProfile tao tai khoan User
    //3.


    //1.Admin System
    //2.Ban Giám Đốc
    //3.HR 


    //position:Nhân Viên -> Trưởng Nhóm -> Trưởng Phòng -> Giám đốc bộ phận 
    //role:HR



    async addUser(payload: AddUser) {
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

    // async addUser(payload: AddUser) {
    //     try {
    //         if (!this.checkValidEmail(payload.inputEmail)) throw new Error("Email không hợp lệ!");

    //         const existingUser = await this.userRepository.findOneBy({ email: payload.inputEmail });
    //         if (existingUser) throw new Error("Email đã được sử dụng!");

    //         const { firstName, lastName } = this.splitName(payload.inputName);

    // const newUser = new User();
    //         newUser.email = payload.inputEmail;
    //         newUser.userName = payload.inputEmail.split('@')[0];
    //         newUser.password = "123456";
    //         newUser.status = "active";

    //         const newProfile = new UserProfile();
    //         newProfile.firstName = firstName;
    //         newProfile.lastName = lastName;
    //         newProfile.age = payload.inputAge;

    //         newUser.userProfile = newProfile;

    //         return await this.userRepository.save(newUser);
    //     } catch (error) {

    //     }


    // }

    async getUser(includeBlocked?: string) {
        let whereCondition: any = {};

        if (includeBlocked !== "true") {
            whereCondition.status = Not("blocked");
        }

        return await this.userRepository.find({
            where: whereCondition,
            relations: { userProfile: true },
            select: {
                userId: true,
                email: true,
                status: true,
                createAt: true,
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
        const user = await this.userRepository.findOneBy({ userId: userID })
        if (!user) {
            const deletedUser = await this.userRepository.findOne({
                where: { userId: userID },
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

    // async findByUsername(username: string): Promise<User | null> {
    //     return await this.userRepository.findOneBy({ userName: username });
    // }

    async findByToken(payload: { token: string }): Promise<User | null> {
        const decodeJWT = jwt.decode(payload.token) as JWTResponse
        console.log(decodeJWT);
        return await this.userRepository.findOneBy({ userId: decodeJWT.userID });
    }

    async softDeleteUser(inputId: number) {
        const user = await this.userRepository.findOneBy({ userId: inputId });
        if (!user) throw new Error("ID không tồn tại hoặc đã bị xóa!");

        await this.userRepository.softDelete(inputId);
        return { message: "Soft delete thành công", userId: inputId };
    }

    async restoreUser(inputId: number) {
        const userDeleted = await this.userRepository.findOne({
            where: { userId: inputId },
            withDeleted: true
        });

        if (!userDeleted || !userDeleted.deletedAt) {
            throw new Error("ID không tồn tại hoặc chưa bị xóa!");
        }

        await this.userRepository.restore(inputId);
        return await this.userRepository.findOne({
            where: { userId: inputId },
            relations: { userProfile: true }
        });
    }

    async updateUser(inputId: number, inputName: string, inputEmail: string, inputAge: number) {
        const user = await this.userRepository.findOne({
            where: { userId: inputId },
            relations: { userProfile: true }
        });

        if (!user) throw new Error("ID không tồn tại!");

        const { firstName, lastName } = this.splitName(inputName);

        if (user.status === "blocked") {
            user.userProfile.firstName = firstName;
            user.userProfile.lastName = lastName;
            user.userProfile.age = inputAge;
            return await this.userRepository.save(user);
        }

        if (!this.checkValidEmail(inputEmail)) throw new Error("Email cập nhật không hợp lệ!");

        if (inputEmail !== user.email) {
            const duplicate = await this.userRepository.findOneBy({ email: inputEmail });
            if (duplicate) throw new Error("Email đã được sử dụng!");
            user.email = inputEmail;
        }

        user.userProfile.firstName = firstName;
        user.userProfile.lastName = lastName;
        user.userProfile.age = inputAge;

        return await this.userRepository.save(user);
    }

    async changeStatusUser(inputId: number, inputStatus: string) {
        const user = await this.userRepository.findOneBy({ userId: inputId });
        if (!user) throw new Error("ID không tồn tại!");

        if (this.checkValidStatus(inputStatus)) {
            user.status = inputStatus;
            return await this.userRepository.save(user);
        }
    }
}
import * as bcrypt from 'bcrypt'
import { User } from "../entities/user-entitie";
import { UserService } from './user.service';


export class AuthService {
    private userService: UserService;
    constructor() {
        this.userService = new UserService();
    }

    async login(payload: { username: string, password: string }): Promise<User> {
        const user = await this.userService.findByUsername(payload.username);

        if (!user) {
            throw new Error("Sai Tài khoản hoặc Mat Khẩu!");
        }

        const isMatch = await bcrypt.compare(payload.password, user.password);

        if (!isMatch) {
            throw new Error("Sai Tài khoản hoặc Mat Khẩu!");

        }

        return user;
    }
}
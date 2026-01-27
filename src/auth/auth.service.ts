import { BadRequestException, Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private userService: UserService,
        private jwtService: JwtService
    ) { }

    async login(payload: { email: string, password: string }) {
        const user = await this.userService.findByEmail(payload.email);

        if (!user) {
            throw new BadRequestException("Sai Tài khoản hoặc Mat Khẩu!");
        }

        const isMatch = await bcrypt.compare(payload.password, user.password);

        if (!isMatch) {
            throw new BadRequestException("Sai Tài khoản hoặc Mat Khẩu!");

        }

        const tokenPayload = {
            userID: user.id,
            userRoles: user.userRoleEntity,
        };

        const token = await this.jwtService.signAsync(tokenPayload, {
            secret: 'TEST',
            expiresIn: '1h',
        });

        return { token, user };
    }
}
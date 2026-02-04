import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from 'src/user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { JwtModule } from '@nestjs/jwt';
import { AuthGuard } from 'src/guard/auth.guard';
import { UserRoleEntity } from 'src/entities/userRole.entity';


@Module({
    imports: [
        TypeOrmModule.forFeature([User, UserRoleEntity]),
        JwtModule.register({
            global: true,
            secret: "TEST",
            signOptions: { expiresIn: "1h" }
        }),
        UserModule
    ],
    controllers: [AuthController],
    providers: [AuthService, AuthGuard],
    exports: [AuthGuard, JwtModule]
})
export class AuthModule { }

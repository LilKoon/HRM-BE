import { Module } from '@nestjs/common';
import { DatabaseModule } from 'database.module';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from 'src/user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { JwtModule } from '@nestjs/jwt';
import { AuthGuard } from 'src/guard/auth.guard';


@Module({
    imports: [
        TypeOrmModule.forFeature([User]),
        JwtModule.register({
            global: true,
            secret: "TEST",
            signOptions: { expiresIn: "1h" }
        }),
        DatabaseModule, UserModule
    ],
    controllers: [AuthController],
    providers: [AuthService, AuthGuard],
    exports: [AuthGuard, JwtModule]
})
export class AuthModule { }

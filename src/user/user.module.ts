import { Module } from '@nestjs/common';
import { DatabaseModule } from 'database.module';
import { UserService } from './user.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { UserProfile } from 'src/entities/userProfile.entity';
import { UserController } from './user.controller';



@Module({
    imports: [TypeOrmModule.forFeature([User, UserProfile])
    ],
    controllers: [UserController],
    providers: [UserService],
    exports: [UserService]
})
export class UserModule { }

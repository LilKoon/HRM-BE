import { Module } from '@nestjs/common';
import { DatabaseModule } from 'database.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { UserProfile } from 'src/entities/userProfile.entity';
import { ManagerService } from './manager.service';
import { ManagerController } from './manager.control';



@Module({
    imports: [TypeOrmModule.forFeature([User, UserProfile])
    ],
    controllers: [ManagerController],
    providers: [ManagerService],
    exports: [ManagerService]
})
export class ManagerModule { }

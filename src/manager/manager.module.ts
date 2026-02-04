import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { UserProfile } from 'src/entities/userProfile.entity';
import { ManagerService } from './manager.service';
import { ManagerController } from './manager.controller';
import { UserRoleEntity } from 'src/entities/userRole.entity';
import { Role } from 'src/entities/role.entity';



@Module({
    imports: [TypeOrmModule.forFeature([User, UserProfile, UserRoleEntity, Role])
    ],
    controllers: [ManagerController],
    providers: [ManagerService],
    exports: [ManagerService]
})
export class ManagerModule { }

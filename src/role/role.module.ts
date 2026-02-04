import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Role } from "src/entities/role.entity";
import { User } from "src/entities/user.entity";
import { UserProfile } from "src/entities/userProfile.entity";
import { UserRoleEntity } from "src/entities/userRole.entity";
import { RoleService } from "./role.service";
import { RoleController } from "./role.controller";

@Module({
    imports: [TypeOrmModule.forFeature([User, UserProfile, UserRoleEntity, Role])
    ],
    controllers: [RoleController],
    providers: [RoleService],
    exports: [RoleService]
})
export class RoleModule { }

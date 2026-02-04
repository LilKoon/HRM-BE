import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Role } from "src/entities/role.entity";
import { User } from "src/entities/user.entity";
import { UserProfile } from "src/entities/userProfile.entity";
import { UpdateRolePermissionDto } from "./dto/updateRolePermission.dto";
import { Repository } from "typeorm";
import { CreateRoleDto } from "./dto/createRole.dto";

@Injectable()
export class RoleService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
        @InjectRepository(UserProfile)
        private userProfileRepository: Repository<UserProfile>,
        @InjectRepository(Role)
        private roleRepository: Repository<Role>,

    ) { }

    async updateRolePermisson(payload: UpdateRolePermissionDto) {
        const role = await this.roleRepository.findOne({
            where: { id: payload.roleID },
        });

        if (!role) {
            throw new BadRequestException("not found");
        }

        role.permissions = payload.permissions

        await this.roleRepository.save(role)
        console.log(payload.permissions)
    }

    async createRole(payload: CreateRoleDto) {
        const role = new Role()
        role.id = payload.id
        role.nameRole = payload.nameRole
        role.permissions = payload.permissions

        await this.roleRepository.save(role)

    }

    async deleteRole(idInput: number) {
        const role = await this.roleRepository.findOneBy({ id: idInput });
        if (!role) throw new NotFoundException("ID không tồn tại!");
        return await this.roleRepository.delete(idInput);
    }

    async 
}
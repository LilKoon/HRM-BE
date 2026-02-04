import { Controller, Get, Query, Post, Body, Put, Param, Delete, Patch, ParseIntPipe, UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/guard/auth.guard';
import { RoleService } from './role.service';
import { Permissions } from 'src/commons/decorators/permission.decorator';
import { TEXT_PERMISSIONS_ROLE } from 'src/commons/constant/permission/permission.role.constant';
import { UpdateRolePermissionDto } from './dto/updateRolePermission.dto';
import { CreateRoleDto } from './dto/createRole.dto';

@Controller("role")
@UseGuards(AuthGuard)
export class RoleController {
    constructor(private readonly roleService: RoleService) { }

    @Patch("updateRolePermission")
    @Permissions(TEXT_PERMISSIONS_ROLE.createRole)
    updateRolePermission(@Body() updateRolePermissionDto: UpdateRolePermissionDto) {
        return this.roleService.updateRolePermisson(updateRolePermissionDto);
    }

    @Post("createRole")
    @Permissions(TEXT_PERMISSIONS_ROLE.createRole)
    createRole(@Body() createRoleDto: CreateRoleDto) {
        return this.roleService.createRole(createRoleDto)
    }

    @Delete("deleteRole/:id")
    @Permissions(TEXT_PERMISSIONS_ROLE.deleteRole)
    deleteRole(@Param('id') id: string) {
        return this.roleService.deleteRole(+id);
    }


}

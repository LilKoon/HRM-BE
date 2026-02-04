import { Controller, Get, Query, Post, Body, Put, Param, Delete, Patch, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ManagerService } from './manager.service';
import { CreateUserDto } from './dto/createUser.dto';
import { UpdateUserDto } from './dto/updateUser.dto';
import { UpdateUserProfileDto } from './dto/updateUserProfile.dto';
import { AuthGuard } from 'src/guard/auth.guard';

import { Permissions } from 'src/commons/decorators/permission.decorator';
import { TEXT_PERMISSIONS_MANAGER } from 'src/commons/constant/permission/permission.manager.constant';
import { FilterUserDto } from './dto/filterUser.dto';

@Controller("manager")
@UseGuards(AuthGuard)
export class ManagerController {
    constructor(private readonly managerService: ManagerService) { }

    @Get('filter-users')
    @Permissions(TEXT_PERMISSIONS_MANAGER.viewUser)
    filterUsers(@Query() filterDto: FilterUserDto) {
        return this.managerService.filterUsers(filterDto);
    }

    // @Get("list")
    // @Permissions(TEXT_PERMISSIONS_MANAGER.viewUser)
    // getList(@Query() query: PaginationDto) {
    //     return this.managerService.getList(query.page, query.limit);
    // }

    // @Get("search")
    // @Permissions(TEXT_PERMISSIONS_MANAGER.viewUser)
    // search(@Query() query: SearchUserDto) {
    //     return this.managerService.searchUsers(
    //         query.keyword,
    //         query.page,
    //         query.limit
    //     );
    // }

    // @Get("sort")
    // @Permissions(TEXT_PERMISSIONS_MANAGER.viewUser)
    // sort(@Query() query: SortUserDto) {
    //     const sortOrder = query.order.toUpperCase() as 'ASC' | 'DESC';

    //     return this.managerService.sortUsers(
    //         query.field,
    //         sortOrder,
    //         query.page,
    //         query.limit
    //     );
    // }

    @Get("detail/:id")
    @Permissions(TEXT_PERMISSIONS_MANAGER.manageUser)
    getUserDetail(@Param('id') id: string) {
        return this.managerService.findById(+id);
    }

    @Post("create")
    @Permissions(TEXT_PERMISSIONS_MANAGER.createUser)
    createUser(@Body() createUserDto: CreateUserDto) {
        return this.managerService.createUser(createUserDto as any);
    }

    @Patch("updateUserAccount/:id")
    @Permissions(TEXT_PERMISSIONS_MANAGER.updateUser)
    updateAccount(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
        return this.managerService.updateUserAccount(+id, updateUserDto);
    }

    @Patch("updateUserProfile/:id")
    @Permissions(TEXT_PERMISSIONS_MANAGER.updateUser)
    updateProfile(@Param('id') id: string, @Body() updateProfile: UpdateUserProfileDto) {
        return this.managerService.updateUserProfile(+id, updateProfile);
    }

    @Patch("changeStatus/:id")
    @Permissions(TEXT_PERMISSIONS_MANAGER.updateUser)
    changeStatus(@Param('id') id: string, @Body('status') status: string) {
        return this.managerService.changeStatusUser(+id, status);
    }

    @Delete("deleteUser/:id")
    @Permissions(TEXT_PERMISSIONS_MANAGER.updateUser)
    deleteUser(@Param('id') id: string) {
        return this.managerService.deleteUser(+id);
    }

    @Post("restoreUser/:id")
    @Permissions(TEXT_PERMISSIONS_MANAGER.updateUser)
    restoreUser(@Param('id') id: string) {
        return this.managerService.restoreUser(+id);
    }

    @Post("seed")
    seedData() {
        return this.managerService.seedUsers();
    }


}
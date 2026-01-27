import { Controller, Get, Query, Post, Body, Put, Param, Delete, Patch, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ManagerService } from './manager.service';
import { CreateUserDto } from './dto/createUser.dto';
import { UpdateUserDto } from './dto/updateUser.dto';
import { UpdateUserProfileDto } from './dto/updateUserProfile.dto';
import { AuthGuard } from 'src/guard/auth.guard';
import { PaginationDto } from './dto/pagination.dto';
import { SearchUserDto } from './dto/search-user.dto';
import { SortUserDto } from './dto/sort-user.dto';

@Controller("manager")
@UseGuards(AuthGuard)
export class ManagerController {
    constructor(private readonly managerService: ManagerService) { }

    @Get("list")
    getList(@Query() query: PaginationDto) {
        return this.managerService.getList(query.page, query.limit);
    }

    @Get("search")
    search(@Query() query: SearchUserDto) {
        return this.managerService.searchUsers(
            query.keyword,
            query.page,
            query.limit
        );
    }

    @Get("sort")
    sort(@Query() query: SortUserDto) {
        const sortOrder = query.order.toUpperCase() as 'ASC' | 'DESC';

        return this.managerService.sortUsers(
            query.field,
            sortOrder,
            query.page,
            query.limit
        );
    }

    @Get("detail/:id")
    getUserDetail(@Param('id') id: string) {
        return this.managerService.findById(+id);
    }

    @Post("create")
    createUser(@Body() createUserDto: CreateUserDto) {
        return this.managerService.createUser(createUserDto as any);
    }

    @Patch("updateUserAccount/:id")
    updateAccount(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
        return this.managerService.updateUserAccount(+id, updateUserDto);
    }

    @Patch("updateUserProfile/:id")
    updateProfile(@Param('id') id: string, @Body() updateProfile: UpdateUserProfileDto) {
        return this.managerService.updateUserProfile(+id, updateProfile);
    }

    @Patch("changeStatus/:id")
    changeStatus(@Param('id') id: string, @Body('status') status: string) {
        return this.managerService.changeStatusUser(+id, status);
    }

    @Delete("deleteUser/:id")
    deleteUser(@Param('id') id: string) {
        return this.managerService.deleteUser(+id);
    }

    @Post("restoreUser/:id")
    restoreUser(@Param('id') id: string) {
        return this.managerService.restoreUser(+id);
    }

    @Post("seed")
    seedData() {
        return this.managerService.seedUsers();
    }
}
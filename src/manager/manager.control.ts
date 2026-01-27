import { Controller, Get, Query, Post, Body, Put, Param, Delete, Patch, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ManagerService } from './manager.service';
import { CreateUserDto } from './dto/createUser.dto';
import { UpdateUserDto } from './dto/updateUser.dto';
import { UpdateUserProfileDto } from './dto/updateUserProfile.dto';
import { AuthGuard } from 'src/guard/auth.guard';

@Controller("manager")
@UseGuards(AuthGuard)
export class ManagerController {
    constructor(private readonly managerService: ManagerService) { }

    @Get("list")
    getList(
        @Query('page') page: string,
        @Query('limit') limit: string
    ) {
        const p = Number(page) || 1;
        const l = Number(limit) || 10;
        return this.managerService.getList(p, l);
    }

    @Get("search")
    search(
        @Query('keyword') keyword: string,
        @Query('page') page: string,
        @Query('limit') limit: string
    ) {
        const p = Number(page) || 1;
        const l = Number(limit) || 10;
        return this.managerService.searchUsers(keyword, p, l);
    }

    @Get("sort")
    sort(
        @Query('field') field: string,
        @Query('order') order: string,
        @Query('page') page: string,
        @Query('limit') limit: string
    ) {
        const p = Number(page) || 1;
        const l = Number(limit) || 10;
        const sortOrder = order && order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

        return this.managerService.sortUsers(field, sortOrder, p, l);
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
import { Controller, Get, Query, Post, Body, Put, Param, Delete, Patch } from '@nestjs/common';
import { CreateUserDto } from './dto/createUser.dto';
import { UserService } from './user.service';


@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Post('create')
    create(@Body() createUserDto: CreateUserDto) {
        return this.userService.createUser(createUserDto);
    }

    // @Patch('updateUser:id')
    // update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    //     return this.userService.updateUser(+id, updateUserDto);
    // }
    // @Patch('updateUserProfile:id')
    // update1(@Param('id') id: string, @Body() updateUserProfileDto: UpdateUserProfileDto) {
    //     return this.userService.update1(+id, updateUserProfileDto);
    // }




}

import { AuthService } from './auth.service';
import { Controller, Get, Query, Post, Body, Put, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { AuthGuard } from 'src/guard/auth.guard';


@Controller("auth")
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post("login")
    create(@Body() loginDto: LoginDto) {
        return this.authService.login(loginDto);
    }

    @UseGuards(AuthGuard)
    @Get("profile")
    getProfile(@Req() req) {
        return req.user;
    }

}
import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGUard } from '../auth/guards/jwt-auth.guard.js';
import type { Request } from 'express';
import { UserService } from './user.service.js';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Get('me')
    @UseGuards(JwtAuthGUard)
    getMe(@Req() req: Request) {
        return req.user;
    }

    @Get('')
    getAllUser() {
        const users = this.userService.getAllUsers();

        return users;
    }
}

import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AuthGuard, IAuthGuard, Type } from '@nestjs/passport';
import { Request } from 'express';
import { JwtGuard } from 'src/auth/guard';

@Controller('users')
export class UserController {
    @UseGuards(JwtGuard)
    @Get('me')
    getMe(@Req() req: any) {
        // Không trả về req.user nữa, mà trả về cái bạn thích
        return {
            msg: 'Chào mừng bạn quay lại!',
            your_email: req.user.email,
            status: 'success'
        };
    }
}


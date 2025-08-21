import { Body, Controller, Post } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
    constructor(private users: UsersService, private auth: AuthService) {}

    @Post('register')
    register(@Body() dto: CreateUserDto) {
        return this.users.create(dto);
    }

    @Post('login')
    async login(@Body() dto: LoginDto) {
        const user = await this.auth.validateUser(dto.username, dto.password);
        return { access_token: this.auth.signToken({id: user.id, username: user.username})};
    }
}

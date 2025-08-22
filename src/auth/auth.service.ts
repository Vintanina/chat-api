import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
    constructor(private users: UsersService, private jwt: JwtService) {}

    async validateUser(username: string, password: string): Promise<any> {
        const user = await this.users.validatePassword(username, password);
        if (user) {
            return user;
        }
        throw new UnauthorizedException('Invalid credentials');
    }

    signToken(user: {id: number; username: string}) {
        return this.jwt.sign({ sub: user.id, username: user.username})
    }
}

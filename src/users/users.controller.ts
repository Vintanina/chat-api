import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private readonly user: UsersService) {}
    
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.user.findById(id);
    }
}

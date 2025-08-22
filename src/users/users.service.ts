import { ConflictException, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {
    constructor(@InjectRepository(User) private repo: Repository<User>) {}

    async create(dto: CreateUserDto) {
        const exists = await this.repo.findOne({where: [{username: dto.username}, { email: dto.email }]});
        if (exists) throw new ConflictException('User or email already exists');
        const password = await bcrypt.hash(dto.password, 10);
        const user = this.repo.create({...dto, password});
        return this.repo.save(user);
    }

    findUsername(username: string) {
        return this.repo.findOne({where: {username}});
    }

    findEmail(email: string) {
        return this.repo.findOne({where: {email}});
    }

    findById(id: number) {
        return this.repo.findOne({where: {id}});
    }

    async validatePassword(username: string, password: string): Promise<User | null> {
        return this.findUsername(username).then(user => {
            if (user && bcrypt.compareSync(password, user.password)) {
                return user;
            }
            return null;
        });
    }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Room } from './entities/room.entity';
import { Message } from './entities/message.entity';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class ChatService {
    constructor(
        @InjectRepository(Room) private rooms: Repository<Room>,
        @InjectRepository(Message) private messages: Repository<Message>,
        private users: UsersService
    ) {}

    async createRoom(name: string, ownerId: number) {
        const owner = await this.users.findById(ownerId);
        if(!owner) throw new NotFoundException('User not found');
        const room = this.rooms.create({ name, users: [owner] });
        await this.rooms.save(room);
        return room;
    }

    async sendMessage(roomId: number, userId: number, content: string) {
        const message = this.messages.create({ room: { id: roomId }, user: { id: userId }, content });
        await this.messages.save(message);
        return message;
    }

    async joinRoom(roomId: number, userId: number) {
        const room = await this.rooms.findOne({ where: { id: roomId } });
        const user = await this.users.findById(userId);
        if (!room || !user) throw new NotFoundException('Room or User not found');
        if (!room.users.find((user) => user.id === userId)) {
            room.users.push(user);
        }
        await this.rooms.save(room);
        return room;
    }

    listRooms() {
        return this.rooms.find();
    }

    getRoomMessages(roomId: number) {
        return this.messages.find({ where: { room: { id: roomId } }, order: { createdAt: 'ASC' } });
    }
}

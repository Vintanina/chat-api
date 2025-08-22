import { Body, Controller, Get, Param, ParseIntPipe, Post, Request } from '@nestjs/common';
import { ChatService } from './chat.service';
import { CreateRoomDto } from './dto/create-room.dto';
import { SendMessageDto } from './dto/send-message.dto';

@Controller('chat')
export class ChatController {
    constructor(private readonly chat: ChatService) {}

    @Post('rooms')
    createRoom(@Body() dto: CreateRoomDto, @Request() req: { user: { userId: number } }) {
        return this.chat.createRoom(dto.name, req.user.userId);
    }

    @Post('rooms/:id/join')
    joinRoom(@Param('id', ParseIntPipe) roomId: number, @Request() req: { user: { userId: number } }) {
        return this.chat.joinRoom(roomId, req.user.userId);
    }

    @Post('messages')
    sendMessage(@Body() dto: SendMessageDto, @Request() req: { user: { userId: number } }) {
        return this.chat.sendMessage(dto.roomId, req.user.userId, dto.content);
    }

    @Get('rooms')
    listRooms() {
        return this.chat.listRooms();
    }

    @Get('rooms/:id/messages')
    getMessages(@Param('id', ParseIntPipe) roomId: number) {
        return this.chat.getRoomMessages(roomId);
    }
}

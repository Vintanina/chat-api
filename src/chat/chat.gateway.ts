import { JwtService } from "@nestjs/jwt";
import { OnGatewayConnection, SubscribeMessage, WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { ChatService } from "./chat.service";
import { Server, Socket } from "socket.io";
import { create } from "domain";

@WebSocketGateway({cors: true})
export class ChatGateway implements OnGatewayConnection {
    @WebSocketServer() server: Server;

    constructor(private jwt: JwtService, private chat: ChatService) {}
    
    
    async handleConnection(client: Socket) {
        try {
            const token = client?.handshake?.auth?.token ?? client.handshake.headers.authorization?.split(' ')[1];
            if (!token) throw new Error('Unauthorized');
            const user = await this.jwt.verifyAsync(token);
            (client as any).userId = user.sub;
        } catch (error) {
            client.disconnect(true);
        }
    }
    @SubscribeMessage('joinRoom')
    async onJoin(client: Socket, roomId: number) {
        const userId = (client as any).userId;
        if (!userId) throw new Error('Unauthorized');
        await this.chat.joinRoom(roomId, userId);
        client.join(`room:${roomId}`);
        this.server.to(`room:${roomId}`).emit('userJoined', userId);
    }

    @SubscribeMessage('sendMessage')
    async onSend(client: Socket, data: {roomId: number; content: string}) {
        const userId = (client as any).userId;
        if (!userId) throw new Error('Unauthorized');
        const message = await this.chat.sendMessage(data.roomId, userId, data.content);
        this.server.to(`room:${data.roomId}`).emit('message', {
            id: message.id,
            content: message.content,
            createdAt: message.createdAt,
            user: { id: message.user.id, username: message.user.username },
            roomId: data.roomId
        });
    }
}
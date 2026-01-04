
import {
    WebSocketGateway,
    WebSocketServer,
    SubscribeMessage,
    OnGatewayConnection,
    OnGatewayDisconnect,
    MessageBody,
    ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
    cors: {
        origin: '*',
    },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
    @WebSocketServer()
    server: Server;

    private readonly logger = new Logger(ChatGateway.name);

    constructor(private readonly chatService: ChatService) { }

    handleConnection(client: Socket) {
        this.logger.log(`Client connected: ${client.id}`);
        // In real app, we verify JWT here and map client.id to userId
    }

    handleDisconnect(client: Socket) {
        this.logger.log(`Client disconnected: ${client.id}`);
    }

    @SubscribeMessage('join_room')
    handleJoinRoom(@MessageBody('roomId') roomId: string, @ConnectedSocket() client: Socket) {
        client.join(roomId);
        this.logger.log(`Client ${client.id} joined room ${roomId}`);
        return { event: 'joined_room', data: roomId };
    }

    @SubscribeMessage('send_message')
    async handleSendMessage(@MessageBody() payload: { roomId: string; senderId: string; content: string }) {
        this.logger.log(`Message in ${payload.roomId}: ${payload.content}`);

        // 1. Save to DB
        const savedMsg = await this.chatService.saveMessage(payload.roomId, payload.senderId, payload.content);

        // 2. Broadcast to room
        this.server.to(payload.roomId).emit('receive_message', savedMsg);

        return savedMsg;
    }
}

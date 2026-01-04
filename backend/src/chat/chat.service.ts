
import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ChatRoom } from './entities/chat-room.entity';
import { ChatMessage } from './entities/chat-message.entity';

@Injectable()
export class ChatService {
    private readonly logger = new Logger(ChatService.name);

    constructor(
        @InjectRepository(ChatRoom)
        private chatRoomRepository: Repository<ChatRoom>,
        @InjectRepository(ChatMessage)
        private chatMessageRepository: Repository<ChatMessage>,
    ) { }

    async createRoom(userAId: string, userBId: string, verticalId: string): Promise<ChatRoom> {
        // Check if room exists
        const existing = await this.chatRoomRepository.findOne({
            where: [
                { userAId, userBId, verticalId },
                { userAId: userBId, userBId: userAId, verticalId }
            ]
        });

        if (existing) {
            this.logger.log(`Chat room already exists for ${userAId} and ${userBId}`);
            return existing;
        }

        const room = this.chatRoomRepository.create({
            userAId,
            userBId,
            verticalId,
        });

        this.logger.log(`Creating chat room for ${userAId} and ${userBId}`);
        return this.chatRoomRepository.save(room);
    }

    async saveMessage(roomId: string, senderId: string, content: string): Promise<ChatMessage> {
        const msg = this.chatMessageRepository.create({
            roomId,
            senderId,
            content,
        });
        return this.chatMessageRepository.save(msg);
    }

    async getMessages(roomId: string): Promise<ChatMessage[]> {
        return this.chatMessageRepository.find({
            where: { roomId },
            order: { createdAt: 'ASC' }
        });
    }
}

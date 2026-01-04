
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { ChatRoom } from './chat-room.entity';

@Entity('chat_messages')
export class ChatMessage {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ name: 'room_id' })
    roomId: string;

    @ManyToOne(() => ChatRoom, (room) => room.messages)
    @JoinColumn({ name: 'room_id' })
    room: ChatRoom;

    @Column({ name: 'sender_id' })
    senderId: string;

    @Column({ type: 'text' })
    content: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;
}

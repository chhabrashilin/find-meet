
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { ChatMessage } from './chat-message.entity';

@Entity('chat_rooms')
export class ChatRoom {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ name: 'user_a_id' })
    userAId: string;

    @Column({ name: 'user_b_id' })
    userBId: string;

    @Column({ name: 'vertical_id' })
    verticalId: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @OneToMany(() => ChatMessage, (message) => message.room)
    messages: ChatMessage[];
}

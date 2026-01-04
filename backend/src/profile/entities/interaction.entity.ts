import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Index } from 'typeorm';

@Entity('interactions')
@Index(['actorId', 'verticalId'])
@Index(['targetId', 'verticalId'])
export class Interaction {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('uuid')
    actorId: string;

    @Column('uuid')
    targetId: string;

    @Column('uuid')
    verticalId: string;

    @Column()
    type: string; // 'LIKE', 'DISLIKE', 'SUPERLIKE'

    @CreateDateColumn()
    @Index()
    createdAt: Date;
}

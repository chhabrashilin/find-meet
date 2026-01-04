
import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Interaction } from '../../profile/entities/interaction.entity';
import { Repository } from 'typeorm';

import { ChatService } from '../../chat/chat.service';
import { NotificationService } from '../../notification/notification.service';

@Processor('interaction')
@Injectable()
export class InteractionProcessor extends WorkerHost {
    private readonly logger = new Logger(InteractionProcessor.name);

    constructor(
        @InjectRepository(Interaction)
        private interactionRepository: Repository<Interaction>,
        private readonly chatService: ChatService,
        private readonly notificationService: NotificationService,
    ) {
        super();
    }

    async process(job: Job<any, any, string>): Promise<any> {
        const { actorId, targetId, verticalId, type, timestamp } = job.data;
        this.logger.debug(`Processing interaction: ${actorId} ${type} ${targetId}`);

        // 1. Save to DB
        const interaction = this.interactionRepository.create({
            actorId,
            targetId,
            verticalId,
            type,
            createdAt: new Date(timestamp),
        });

        try {
            await this.interactionRepository.save(interaction);
        } catch (e) {
            // Handle unique constraint violations (already swiped) gracefully
            this.logger.warn(`Failed to save interaction: ${e.message}`);
            return;
        }

        // 2. Check for Match (Mutual Like)
        if (type === 'LIKE') {
            const reciprocal = await this.interactionRepository.findOne({
                where: {
                    actorId: targetId,
                    targetId: actorId, // Check if target liked actor
                    verticalId,
                    type: 'LIKE',
                }
            });

            if (reciprocal) {
                await this.handleMatch(actorId, targetId, verticalId);
            }
        }
    }

    private async handleMatch(userA: string, userB: string, verticalId: string) {
        this.logger.log(`🎉 IT'S A MATCH! Users: ${userA} & ${userB}`);

        // 1. Create Chat Room
        await this.chatService.createRoom(userA, userB, verticalId);
        this.logger.log(`Chat room created for ${userA} and ${userB}`);

        // 2. Notify Users
        await this.notificationService.sendPushNotification(userA, 'New Match!', 'You have a new match!', { type: 'MATCH', partnerId: userB });
        await this.notificationService.sendPushNotification(userB, 'New Match!', 'You have a new match!', { type: 'MATCH', partnerId: userA });
    }
}

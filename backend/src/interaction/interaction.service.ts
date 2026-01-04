
import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class InteractionService {
    private readonly logger = new Logger(InteractionService.name);

    constructor(
        @InjectQueue('interaction') private interactionQueue: Queue,
    ) { }

    async recordInteraction(actorId: string, targetId: string, verticalId: string, type: 'LIKE' | 'PASS') {
        // 1. Validate inputs (basic)
        if (actorId === targetId) {
            throw new Error('Cannot interact with yourself');
        }

        // 2. Add to Queue for async processing
        // We used 'removeOnComplete' to keep Redis clean.
        await this.interactionQueue.add('process-interaction', {
            actorId,
            targetId,
            verticalId,
            type,
            timestamp: new Date().toISOString(),
        }, {
            removeOnComplete: true,
            removeOnFail: 1000, // Keep last 1000 failed jobs for debugging
        });

        this.logger.log(`Queued interaction: ${actorId} -> ${targetId} (${type})`);
        return { success: true, status: 'queued' };
    }
}

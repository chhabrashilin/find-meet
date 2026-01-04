
import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { InteractionService } from './interaction.service';

@Controller('interactions')
export class InteractionController {
    constructor(private readonly interactionService: InteractionService) { }

    @Post()
    async create(@Body() body: any, @Req() req: any) {
        // Mock user ID from header for testing, or default
        const actorId = req.headers['x-user-id'] || "mock-user-id";

        // Body should contain: targetId, verticalId, type
        const { targetId, verticalId, type } = body;

        return this.interactionService.recordInteraction(actorId, targetId, verticalId, type);
    }
}

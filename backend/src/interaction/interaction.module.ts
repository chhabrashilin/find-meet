
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BullModule } from '@nestjs/bullmq';
import { InteractionController } from './interaction.controller';
import { InteractionService } from './interaction.service';
import { InteractionProcessor } from './queue/interaction.processor';
import { Interaction } from '../profile/entities/interaction.entity';
import { ChatModule } from '../chat/chat.module';


@Module({
    imports: [
        TypeOrmModule.forFeature([Interaction]),
        BullModule.registerQueue({
            name: 'interaction',
        }),
        ChatModule,
    ],
    controllers: [InteractionController],
    providers: [InteractionService, InteractionProcessor],
    exports: [InteractionService],
})
export class InteractionModule { }


import { Module } from '@nestjs/common';
import { DiscoveryService } from './discovery.service';
import { DiscoveryController } from './discovery.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Persona } from '../profile/entities/persona.entity';
import { Interaction } from '../profile/entities/interaction.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([Persona, Interaction]),
    ],
    controllers: [DiscoveryController],
    providers: [DiscoveryService],
})
export class DiscoveryModule { }

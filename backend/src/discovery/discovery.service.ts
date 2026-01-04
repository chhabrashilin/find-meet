
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Persona } from '../profile/entities/persona.entity';

@Injectable()
export class DiscoveryService {
    constructor(
        @InjectRepository(Persona)
        private personaRepository: Repository<Persona>,
    ) { }

    async getFeed(
        lat: number,
        long: number,
        verticalId: string,
        filters: Record<string, any> = {},
        radiusInMeters: number = 10000
    ) {
        // 1. Basic Geo Query using PostGIS ST_DWithin
        // We want to find personas matching the vertical, within radius, excluding the user themselves.

        // Note: In a real app, 'verticalId' usually comes from the context, 
        // and we might need to join with User table to filter active users.

        const query = this.personaRepository.createQueryBuilder('persona')
            .where('persona.verticalId = :verticalId', { verticalId })
            // .andWhere('persona.userId != :userId', { userId }) // basic exclusion
            .andWhere(
                `ST_DWithin(
            persona.location, 
            ST_SetSRID(ST_MakePoint(:long, :lat), 4326), 
            :radius
          )`,
                { long, lat, radius: radiusInMeters }
            );

        // Dynamic JSONB Filtering
        Object.entries(filters).forEach(([key, value]) => {
            // Assuming exact match for now. 
            // For ranges (slider), we might need special handling like 'min_ntrp', 'max_ntrp' keys from frontend
            // or check the schema type.

            // Basic exact match for text/select:
            if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
                query.andWhere(`persona.attributes ->> :key = :value`, { key, value: String(value) });
            }

            // Array containment for multiselect:
            if (Array.isArray(value)) {
                // Check if persona attribute (array) contains ANY of the filter values (OR logic)
                // OR check if persona attribute (string) is IN the filter values
                // This depends on how data is stored. Let's assume simple string match for MVP.
            }
        });

        return query.getMany();
    }
}



import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from '../common/database/database.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Vertical } from '../vertical/entities/vertical.entity';
import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { Repository } from 'typeorm';
import { getRepositoryToken } from '@nestjs/typeorm';

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        DatabaseModule,
        TypeOrmModule.forFeature([Vertical]), // Only need Vertical entity
    ],
})
class SeedModule { }

async function bootstrap() {
    const logger = new Logger('SeedVerticals');
    const appContext = await NestFactory.createApplicationContext(SeedModule);

    // Get Repository directly
    const verticalRepo = appContext.get<Repository<Vertical>>(getRepositoryToken(Vertical));

    const verticals = [
        {
            slug: 'startup',
            name: 'FoundersConnect',
            config: {
                theme: {
                    primaryColor: '#4F46E5', // Indigo-600
                    secondaryColor: '#E0E7FF', // Indigo-100
                    accentColor: '#F59E0B', // Amber-500
                    textColor: '#1F2937', // Gray-800
                },
                terminology: {
                    user: 'Founder',
                    match: 'Connection',
                    action: 'Connect',
                },
            },
            schema: {
                sections: [
                    {
                        title: 'Basic Info',
                        fields: [
                            {
                                id: 'role',
                                label: 'Your Role',
                                type: 'select',
                                options: ['Founder', 'Co-founder', 'Angel Investor', 'VC', 'Employee', 'Freelancer'],
                                required: true,
                            },
                            {
                                id: 'industry',
                                label: 'Industry',
                                type: 'select',
                                options: ['SaaS', 'Fintech', 'Healthtech', 'Edtech', 'E-commerce', 'AI/ML', 'Web3', 'Other'],
                                required: true,
                            },
                        ],
                    },
                    {
                        title: 'Details',
                        fields: [
                            {
                                id: 'stage',
                                label: 'Startup Stage',
                                type: 'select',
                                options: ['Idea Phase', 'Pre-Seed', 'Seed', 'Series A', 'Series B+', 'Bootstrapped'],
                                required: true,
                            },
                            {
                                id: 'skills',
                                label: 'Top Skills (Select up to 3)',
                                type: 'multiselect', // Frontend must implement this renderer or map to Select
                                options: ['Product Management', 'Engineering', 'Sales', 'Marketing', 'Design', 'Operations', 'Finance'],
                                required: true,
                                maxSelect: 3,
                            },
                            {
                                id: 'bio',
                                label: 'Elevator Pitch',
                                type: 'text',
                                multiline: true,
                                required: false,
                            }
                        ],
                    },
                ],
            },
        },
        {
            slug: 'tennis',
            name: 'RallyPoint',
            config: {
                theme: {
                    primaryColor: '#10B981', // Emerald-500
                    secondaryColor: '#D1FAE5', // Emerald-100
                    accentColor: '#EF4444', // Red-500
                    textColor: '#064E3B', // Emerald-900
                },
                terminology: {
                    user: 'Player',
                    match: 'Hitting Partner',
                    action: 'Challenge',
                },
            },
            schema: {
                sections: [
                    {
                        title: 'Player Profile',
                        fields: [
                            {
                                id: 'ntrp_level',
                                label: 'NTRP Level',
                                type: 'slider',
                                min: 1.5,
                                max: 7.0,
                                step: 0.5,
                                required: true,
                            },
                            {
                                id: 'play_style',
                                label: 'Play Style',
                                type: 'select',
                                options: ['Baselines', 'Serve & Volley', 'All-Court', 'Counter Puncher'],
                                required: true,
                            },
                        ],
                    },
                    {
                        title: 'Preferences',
                        fields: [
                            {
                                id: 'availability',
                                label: 'Availability',
                                type: 'multiselect',
                                options: ['Weekdays Morning', 'Weekdays Evening', 'Weekends'],
                                required: true,
                            },
                            {
                                id: 'court_preference',
                                label: 'Court Surface',
                                type: 'select',
                                options: ['Hard', 'Clay', 'Grass', 'Carpet', 'Any'],
                                required: false,
                            }
                        ],
                    },
                ],
            },
        },
    ];

    for (const v of verticals) {
        const existing = await verticalRepo.findOne({ where: { slug: v.slug } });
        if (existing) {
            logger.log(`Updating vertical: ${v.name}`);
            await verticalRepo.update(existing.id, v as any);
        } else {
            logger.log(`Creating vertical: ${v.name}`);
            await verticalRepo.save(v as any);
        }
    }

    logger.log('Seeding complete!');
    await appContext.close();
}

bootstrap();

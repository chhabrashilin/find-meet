import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import type { Point } from 'geojson';

@Entity('personas')
@Index(['userId', 'verticalId'], { unique: true })
export class Persona {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('uuid')
    userId: string;

    @Column('uuid')
    verticalId: string;

    @Column('jsonb', { default: {} })
    @Index({ where: "(attributes IS NOT NULL)", fulltext: true }) // GIN index support needs raw SQL usually but typeorm supports basic jsonb index
    attributes: Record<string, any>;

    @Column({
        type: 'geometry',
        spatialFeatureType: 'Point',
        srid: 4326,
        nullable: true,
    })
    @Index({ spatial: true })
    location: Point;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}

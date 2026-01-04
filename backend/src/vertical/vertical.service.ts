import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vertical } from './entities/vertical.entity';
import { CreateVerticalDto } from './dto/create-vertical.dto';
import { UpdateVerticalDto } from './dto/update-vertical.dto';

@Injectable()
export class VerticalService {
    constructor(
        @InjectRepository(Vertical)
        private verticalRepository: Repository<Vertical>,
    ) { }

    create(createVerticalDto: CreateVerticalDto) {
        const vertical = this.verticalRepository.create(createVerticalDto);
        return this.verticalRepository.save(vertical);
    }

    findAll() {
        return this.verticalRepository.find();
    }

    async findOne(id: string) {
        const vertical = await this.verticalRepository.findOne({ where: { id } });
        if (!vertical) throw new NotFoundException('Vertical not found');
        return vertical;
    }

    async findBySlug(slug: string) {
        const vertical = await this.verticalRepository.findOne({ where: { slug } });
        // Note: Don't throw here if used for internal lookup flexibility, but controller might want to throw.
        // For consistency with findOne, let's return null if not found and let caller handle.
        return vertical;
    }

    async update(id: string, updateVerticalDto: UpdateVerticalDto) {
        const vertical = await this.findOne(id);
        this.verticalRepository.merge(vertical, updateVerticalDto);
        return this.verticalRepository.save(vertical);
    }

    async remove(id: string) {
        const vertical = await this.findOne(id);
        return this.verticalRepository.remove(vertical);
    }
}

import { Controller, Get, Post, Body, Patch, Param, Delete, NotFoundException } from '@nestjs/common';
import { VerticalService } from './vertical.service';
import { CreateVerticalDto } from './dto/create-vertical.dto';
import { UpdateVerticalDto } from './dto/update-vertical.dto';

@Controller('verticals')
export class VerticalController {
    constructor(private readonly verticalService: VerticalService) { }

    @Post()
    create(@Body() createVerticalDto: CreateVerticalDto) {
        return this.verticalService.create(createVerticalDto);
    }

    @Get()
    findAll() {
        return this.verticalService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        // If it looks like a UUID, find by ID, otherwise find by slug
        // Simple heuristic: UUIDs have 32 hex digits + 4 dashes = 36 chars.
        if (id.length === 36 && id.includes('-')) {
            return this.verticalService.findOne(id);
        }
        // Assume it's a slug if not a UUID (or handle explicitly)
        return this.verticalService.findBySlug(id);
    }

    @Get(':slug/schema')
    async getSchema(@Param('slug') slug: string) {
        const vertical = await this.verticalService.findBySlug(slug);
        if (!vertical) {
            throw new NotFoundException(`Vertical with slug ${slug} not found`);
        }
        return vertical.schema;
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateVerticalDto: UpdateVerticalDto) {
        return this.verticalService.update(id, updateVerticalDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.verticalService.remove(id);
    }
}

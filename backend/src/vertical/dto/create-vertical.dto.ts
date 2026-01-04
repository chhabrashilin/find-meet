import { IsString, IsNotEmpty, IsOptional, IsObject } from 'class-validator';

export class CreateVerticalDto {
    @IsString()
    @IsNotEmpty()
    slug: string;

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsObject()
    @IsOptional()
    config?: Record<string, any>;

    @IsObject()
    @IsOptional()
    schema?: Record<string, any>;
}

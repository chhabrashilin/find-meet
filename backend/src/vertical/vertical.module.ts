import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VerticalController } from './vertical.controller';
import { VerticalService } from './vertical.service';
import { Vertical } from './entities/vertical.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Vertical])],
  controllers: [VerticalController],
  providers: [VerticalService],
  exports: [VerticalService],
})
export class VerticalModule { }

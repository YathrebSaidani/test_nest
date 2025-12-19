import { Module } from '@nestjs/common';
import { PhareService } from './phare.service';
import { PhareController } from './phare.controller';
import { PhareRepository } from './phare.repository';

@Module({
  providers: [PhareService , PhareRepository],
  exports: [PhareService],
  controllers: [PhareController]

})
export class PhareModule {}

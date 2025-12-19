import { Module } from '@nestjs/common';
import { AudioService } from './audio.service';
import { AudioController } from './audio.controller';
import { AudioRepository } from './audio.repository';

@Module({
  providers: [AudioService, AudioRepository],
   exports: [AudioService],
  controllers: [AudioController]
})
export class AudioModule {}

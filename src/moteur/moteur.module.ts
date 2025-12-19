import { Module } from '@nestjs/common';
import { MoteurService } from './moteur.service';
import { MoteurController } from './moteur.controller';
import { MoteurRepository } from './moteur.repository';

@Module({
  providers: [MoteurService , MoteurRepository],
  controllers: [MoteurController],
  exports: [MoteurService]
})
export class MoteurModule {}

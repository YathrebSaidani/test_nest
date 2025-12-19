import { Injectable } from '@nestjs/common';
import { MoteurService } from '../moteur/moteur.service';
import { GenerateurService } from '../generateur/generateur.service';
import { PhareService } from '../phare/phare.service';
import { AudioService } from '../audio/audio.service';

@Injectable()
export class VehiculeService {
  constructor(
    private moteur: MoteurService,
    private generateur: GenerateurService,
    private phare: PhareService,
    private audio: AudioService,
  ) {}

  operate() {
    return [
      this.moteur.startMoteur(),
      this.generateur.generate(),
      this.phare.allumer(),
      this.audio.jouer(),
      'Véhicule prêt 🚗',
    ];
  }
}

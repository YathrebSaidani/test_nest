import { Injectable } from '@nestjs/common';
import { MoteurRepository } from './moteur.repository';

@Injectable()
export class MoteurService {
  constructor(private repo: MoteurRepository) {}

  startMoteur() {
    return this.repo.start();
  }

  status() {
    return this.repo.getStatus();
  }
}

import { Injectable } from '@nestjs/common';

import { GenerateurRepository } from './generateur.repository';

@Injectable()
export class GenerateurService {
  constructor(private repo: GenerateurRepository) {}

  generate() {
    return this.repo.generatePower();
  }
}

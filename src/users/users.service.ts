import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { User } from './user.entity';
import { ObjectId } from 'mongodb';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: MongoRepository<User>,
  ) {}

  create(email: string, password: string) {
    const user = this.userRepository.create({
      email,
      password,
      active: false,
    });
    return this.userRepository.save(user); // يشغّل Hooks
  }

  findAll() {
    return this.userRepository.find();
  }

  findOneById(id: string) {
    return this.userRepository.findOneBy({ id: new ObjectId(id) });
  }

  findOneByEmail(email: string) {
    return this.userRepository.findOneBy({ email });
  }

  findActive() {
    return this.userRepository.find({ where: { active: true } });
  }

  async update(id: string, attrs: Partial<User>) {
    const user = await this.findOneById(id);
    if (!user) {
    throw new Error('User not found');
  }
    Object.assign(user, attrs);
    return this.userRepository.save(user); 
  }

async remove(id: string) {
  const user = await this.findOneById(id);

  if (!user) {
    throw new Error('User not found');
  }

  return this.userRepository.remove(user);
}

  async activate(email: string, password: string) {
    const user = await this.findOneByEmail(email);
    if (!user || user.password !== password) {
      throw new Error('Invalid credentials');
    }
    user.active = true;
    return this.userRepository.save(user);
  }
}

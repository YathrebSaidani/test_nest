import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from './entities/post.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { ObjectId } from 'mongodb';

@Injectable()
export class PostService {
  constructor(
    @InjectRepository(Post)
    private readonly repo: Repository<Post>,
  ) {}

  create(dto: CreatePostDto) {
    const post = this.repo.create(dto);
    return this.repo.save(post);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: string) {
    const post = await this.repo.findOneBy({ _id: new ObjectId(id) });
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  async update(id: string, dto: UpdatePostDto) {
    const post = await this.findOne(id);
    Object.assign(post, dto);
    return this.repo.save(post);
  }

  async remove(id: string) {
    const post = await this.findOne(id);
    return this.repo.remove(post);
  }

  async countPosts() {
    const posts = await this.repo.find();
    return {
      totalPosts: posts.length,
      posts,
    };
  }
}

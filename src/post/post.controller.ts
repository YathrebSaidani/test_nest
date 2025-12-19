import { Controller, Get, Post, Body, Param, Patch, Delete, UseInterceptors } from '@nestjs/common';
import { PostService } from './post.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PostStatusInterceptor } from './interceptors/post-status.interceptor';
import { DateAfterNowPipe } from './pipes/date-after-now.pipe';

@UseInterceptors(PostStatusInterceptor)
@Controller('posts')
export class PostController {
  constructor(private readonly service: PostService) {}

  @Post()
  create(@Body(new DateAfterNowPipe()) dto: CreatePostDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    console.log("find all");
    
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdatePostDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}

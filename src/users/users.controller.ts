import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {

  constructor(private usersService: UsersService) {}

  @Post()
  create(@Body() body) {
    return this.usersService.create(body.email, body.password);
  }

  @Put('activate')
  activate(@Body() body) {
    return this.usersService.activate(body.email, body.password);
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.usersService.findOneById(id);
  }

  @Get('email/:email')
  findByEmail(@Param('email') email: string) {
    return this.usersService.findOneByEmail(email);
  }

  @Get('active')
  findActive() {
    return this.usersService.findActive();
  }
}

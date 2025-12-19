import { Body, Controller, Get, NotFoundException, Param, Post } from '@nestjs/common';
import path from 'path';
import { CreateMessageDto } from './create-message.dto';
import { MessagesService } from './messages.service';

@Controller('messages')
export class MessagesController {
      messagesService: MessagesService   ;


    @Get()
    listmessage(){
        return this.messagesService.findAll();
    }

      @Get("/:id")

  async getMessage(@Param("id") id: string) {

    const message = await this.messagesService.findOne(id)

    if (!message) {

      throw new NotFoundException ("Le message n'existe pas")

    }

    return message

  }

    @Post ()
    createmessage(@Body() body: CreateMessageDto  ) {

    {
        console.log(body);
    }



    }
}

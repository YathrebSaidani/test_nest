
import { MessagesRepository } from "./messages.repository";

export class MessagesService {
     messagesRepository: MessagesRepository 
   
  findOne(id: string) {

    return this.messagesRepository.findOne(id)

  }  

  findAll() {

    return this.messagesRepository.findAll()

  }  

  create(content: string) {

    return this.messagesRepository.create(content)

  }
}


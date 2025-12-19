import { BadRequestException, Injectable, PipeTransform } from "@nestjs/common";
import { CreatePostDto } from "../dto/create-post.dto";

@Injectable()
export class DateAfterNowPipe implements PipeTransform {
  transform(value: CreatePostDto) {
    if (value.created_at <= new Date()) {
      throw new BadRequestException('Date must be in the future');
    }
    return value;
  }
}

import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { map } from "rxjs";

@Injectable()
export class PostStatusInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    return next.handle().pipe(
      map(data => {
        const filter = (post) =>
          post.status ? post : { title: post.title };

        return Array.isArray(data)
          ? data.map(filter)
          : filter(data);
      }),
    );
  }
}

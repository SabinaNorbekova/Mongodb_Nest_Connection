import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UserSchema } from 'src/schemas/user.schema';
import { PostController } from './post.controller';
import { PostsService } from './post.service';
import { PostSchema } from 'src/schemas/post.schema';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost/posts'),
    MongooseModule.forFeature([{ name: 'Posts', schema: PostSchema }]),
  ],
  controllers: [PostController],
  providers: [PostsService],
})
export class PostModule {}

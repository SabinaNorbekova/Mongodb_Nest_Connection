import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Param,
} from '@nestjs/common'; 
import { PostsService } from './post.service';
import { Posts } from 'src/schemas/post.schema';

@Controller('posts')
export class PostController {
  constructor(private readonly postsService: PostsService) {}

  @Get()
  getAllPosts() {
    return this.postsService.getAllPosts();
  }

  @Get(':id')
  getOnePost(@Param('id') id: string) {
    return this.postsService.getOnePost(id); 
  }

  @Post()
  createPost(@Body() payload: Posts) {
    return this.postsService.createPost(payload);
  }

  @Put(':id') 
  updatePost(@Param('id') id: string, @Body() data: Posts) {
    return this.postsService.updatePost(id, data);
  }

  @Delete(':id')
  deletePost(@Param('id') id: string) {
    return this.postsService.deletePost(id);
  }
}

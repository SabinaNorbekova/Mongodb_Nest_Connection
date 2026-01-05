import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Document, Model } from 'mongoose';
import { Posts } from 'src/schemas/post.schema';

@Injectable()
export class PostsService {
  constructor(@InjectModel(Posts.name) private postsModel: Model<Document>) {}

  async createPost(payload: Posts) {
    const newPost = new this.postsModel(payload);

    await newPost.save();

    return {
      success: true,
      data: newPost,
    };
  }

  async getAllPosts() {
    // .populate('author') orqali post bilan birga user ma'lumotlarini ham olamiz
    const posts = await this.postsModel.find().populate('author').exec();
    return {
      success: true,
      data: posts,
    };
  }

  async getOnePost(id: string) {
    const post = await this.postsModel.findById(id).populate('author').exec();
    return {
      success: true,
      data: post,
    };
  }

  async updatePost(id, data) {
    const newPost = await this.postsModel.findOneAndUpdate(id, data);
    return {
      success: true,
      message: 'Post updated',
      data: newPost,
    };
  }

  async deletePost(id) {
    const post = await this.postsModel.findOneAndDelete(id);
    return {
      success: true,
      message: 'Post deleted succesfully',
    };
  }
}

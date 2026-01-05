import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { User } from './user.schema'; 

export type PostDocument = HydratedDocument<Posts>;

@Schema()
export class Posts {
  @Prop()
  headline: string;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' }) 
  author: User;

  @Prop({ default: Date.now })
  dataPublished: Date;

  @Prop()
  articleBody: string;
}

export const PostSchema = SchemaFactory.createForClass(Posts);

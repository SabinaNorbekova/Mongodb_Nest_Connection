import { HydratedDocument } from "mongoose"
import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose'

export type PostDocument = HydratedDocument<User>

@Schema()
export class User{
    @Prop()
    firstName: string

    @Prop()
    age: number
    
    @Prop()
    email: string
    
    @Prop()
    password:string
}

export const UserSchema = SchemaFactory.createForClass(User)

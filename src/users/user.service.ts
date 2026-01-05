import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Document, Model } from "mongoose";
import { User } from "src/schemas/user.schema";

@Injectable()
export class UserService{
    constructor(@InjectModel(User.name) private userModel: Model<Document>) { }
    
    async createUser(payload: User) {
        const newUser = new this.userModel(payload)

        await newUser.save()

        return {
            success: true,
            data: newUser
        }
        
    }

    async getAllUsers() {
        const users = await this.userModel.find()
        return {
            success: true,
            data: users
        }
    }

    async getOneUser(id) {
        const user = await this.userModel.findOne(id)
        
        return {
            success: true,
            data:user
        }
    }

    async updateUser(id,data) {
        const newUser = await this.userModel.findOneAndUpdate(id, data)
        return {
            success: true,
            message:'User updated',
            data: newUser
        }
        
    }
    
    async delete(id) {
        const user = await this.userModel.findOneAndDelete(id)
        return {
            success: true,
            message: 'User deleted succesfully'
        }
    }
}
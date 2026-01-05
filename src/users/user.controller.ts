import { Body, Controller, Delete, Get, Post, Put } from "@nestjs/common";
import { UserService } from "./user.service";
import { User } from "src/schemas/user.schema";

@Controller('users')
export class UserControler{
    constructor(private readonly userService: UserService) { }
    
    @Get()
    getAllUsers() {
        return this.userService.getAllUsers()
    }

    @Get(":id")
    getoneUser(payload) {
        return this.userService.getOneUser(payload)
    }

    @Post()
    createUser(@Body() payload: User) {
        return this.userService.createUser(payload)
    }

    @Put()
    updateUser(@Body() payload: User, data) {
        return this.userService.updateUser(payload,data)
    }

    @Delete()
    deleteUser(@Body() payload: User) {
        return this.userService.delete(payload)
    }
}
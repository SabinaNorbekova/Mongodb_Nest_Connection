import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { UserSchema } from "src/schemas/user.schema";
import { UserControler } from "./user.controller";
import { UserService } from "./user.service";

@Module({
    imports: [
        MongooseModule.forRoot("mongodb://localhost/users"),
        MongooseModule.forFeature([{name:"User", schema:UserSchema}])
    ],
    controllers: [UserControler],
    providers:[UserService]
})

export class UserModule{}
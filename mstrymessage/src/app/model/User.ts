import mongoose, {Schema , Document} from "mongoose";
import { unique } from "next/dist/build/utils";

export interface Message extends Document{
    content :string;
    createdAt:Date;
}

const MessageSchema: Schema<Message> = new Schema({
    content:{
        type:String,
        required:true
    },

    createdAt:{
        type:Date,
        required:true,
        default:Date.now()
    }
})

export interface User extends Document{
    username :string;
    email:string;
    password:Date;
    verifyCode:string;
    verifyCodeExpiry:Date;
    isAcceptingMessage:boolean;
    message:Message[]
}

const Userchema: Schema<User> = new Schema({
    username:{
        type:String,
        required:[true, "Username is required"],
        trim:true,
        unique:true
    },

    email:{
       type:String,
       required:[true, "Email is required"],
       trim:true,
       unique:true,
       match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "please enter a valid mail id"]
    }
})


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
    password:string;
    verifyCode:string;
    verifyCodeExpiry:Date;
    isVerified:boolean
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
    },

    password:{
       type:String,
       required:[true, "Password is required"], 
    },

    verifyCode:{
       type:String,
       required:[true, "Verify code is required"], 
    },
     verifyCodeExpiry:{
       type:Date,
       required:[true, "Verify code Expiry is required"], 
    },
    isVerified: { 
        type:Boolean,
        default:false,
    },

     isAcceptingMessage: { 
        type:Boolean,
        default:true,
    },

    message: [MessageSchema]

})


const UserModel = (mongoose.models.User as mongoose.Model<User>) || mongoose.model<User>("User" ,Userchema)
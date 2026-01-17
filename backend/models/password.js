import mongoose, { mongo } from "mongoose";

let password = new mongoose.Schema({
    site:String,
    username:String,
    password:String
})

export const Password = mongoose.model('Passwords',password)
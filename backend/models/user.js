const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({

name:{
type:String,
required:true
},

email:{
type:String,
required:true,
unique:true
},

password:{
type:String,
required:true
},

phone:{
type:String
},

address:{
type:String
},

role:{
type:String,
enum:["user","admin","pharmacy"],
default:"user"
},

wishlist:[
{
type:mongoose.Schema.Types.ObjectId,
ref:"Medicine"
}
],

healthRecords:[
{
file:String,
date:{
type:Date,
default:Date.now
}
}
],

createdAt:{
type:Date,
default:Date.now
}

})

module.exports = mongoose.model("User",userSchema)
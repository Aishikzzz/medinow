const mongoose = require("mongoose")

const prescriptionSchema = new mongoose.Schema({

user:{
type:mongoose.Schema.Types.ObjectId,
ref:"User"
},

file:{
type:String
},

extractedText:{
type:String
},

status:{
type:String,
enum:["pending","approved","rejected"],
default:"pending"
},

createdAt:{
type:Date,
default:Date.now
}

})

module.exports = mongoose.model("Prescription",prescriptionSchema)
const mongoose = require("mongoose")

const orderSchema = new mongoose.Schema({

user:{
type:mongoose.Schema.Types.ObjectId,
ref:"User",
required:true
},

items:[
{
medicine:{
type:mongoose.Schema.Types.ObjectId,
ref:"Medicine"
},

name:String,

price:Number,

quantity:Number
}
],

totalAmount:{
type:Number
},

deliveryType:{
type:String,
enum:["normal","fast","emergency"],
default:"normal"
},

paymentMethod:{
type:String,
enum:["online","cod"],
default:"cod"
},

paymentStatus:{
type:String,
default:"pending"
},

status:{
type:String,
enum:["Processing","Packed","Out for Delivery","Delivered","Cancelled"],
default:"Processing"
},

trackingId:{
type:String
},

deliveryAddress:{
type:String
},

createdAt:{
type:Date,
default:Date.now
}

})

module.exports = mongoose.model("Order",orderSchema)
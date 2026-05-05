const mongoose = require("mongoose")

const pharmacySchema = new mongoose.Schema({
    name: String,
    price: Number,
    stock: Number,
    location:{
        lat:Number,
        lng:Number
    }
})

const medicineSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    category:String,
    price:Number,
    saltComposition:String,
    genericFor:String,
    pharmacies:[pharmacySchema]
})

module.exports = mongoose.model("Medicine",medicineSchema)
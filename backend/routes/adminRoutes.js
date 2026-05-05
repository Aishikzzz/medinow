const express = require("express")
const router = express.Router()

const Medicine = require("../models/Medicine")
const Order = require("../models/Order")
const User = require("../models/User")

router.get("/dashboard", async(req,res)=>{

try{

const users = await User.countDocuments()
const medicines = await Medicine.countDocuments()
const orders = await Order.countDocuments()

res.json({
users,
medicines,
orders
})

}catch(error){

res.status(500).json({error:error.message})

}

})

module.exports = router
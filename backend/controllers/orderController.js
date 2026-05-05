const Order = require("../models/Order")

// CREATE ORDER
exports.createOrder = async(req,res)=>{

try{

const order = new Order(req.body)

await order.save()

res.status(201).json({
message:"Order placed successfully",
order
})

}catch(error){

res.status(500).json({error:error.message})

}

}

// GET USER ORDERS
exports.getUserOrders = async(req,res)=>{

try{

const orders = await Order.find({user:req.params.userId})
.populate("items.medicine")

res.json(orders)

}catch(error){

res.status(500).json({error:error.message})

}

}

// UPDATE ORDER STATUS
exports.updateOrderStatus = async(req,res)=>{

try{

const order = await Order.findById(req.params.id)

order.status = req.body.status

await order.save()

res.json({
message:"Order status updated",
order
})

}catch(error){

res.status(500).json({error:error.message})

}

}
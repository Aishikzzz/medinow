const Medicine = require("../models/Medicine")

// ADD MEDICINE
exports.addMedicine = async(req,res)=>{

try{

const medicine = new Medicine(req.body)

await medicine.save()

res.status(201).json({
message:"Medicine added",
medicine
})

}catch(error){

res.status(500).json({error:error.message})

}

}


// GET ALL MEDICINES
exports.getMedicines = async(req,res)=>{

try{

const medicines = await Medicine.find()

res.json(medicines)

}catch(error){

res.status(500).json({error:error.message})

}

}


// SEARCH MEDICINES
exports.searchMedicine = async(req,res)=>{

try{

const keyword = req.query.q

const medicines = await Medicine.find({
name:{ $regex:keyword, $options:"i" }
})

res.json(medicines)

}catch(error){

res.status(500).json({error:error.message})

}

}


// CATEGORY FILTER
exports.getByCategory = async(req,res)=>{

try{

const category = req.params.category

const medicines = await Medicine.find({category})

res.json(medicines)

}catch(error){

res.status(500).json({error:error.message})

}

}


// GENERIC MEDICINE SUGGESTION
exports.getGenericMedicines = async(req,res)=>{

try{

const salt = req.query.salt

const medicines = await Medicine.find({saltComposition:salt})

res.json(medicines)

}catch(error){

res.status(500).json({error:error.message})

}

}


// PRICE COMPARISON BETWEEN PHARMACIES
exports.comparePrices = async(req,res)=>{

try{

const name = req.query.name

const medicine = await Medicine.findOne({name})

if(!medicine){
return res.status(404).json({message:"Medicine not found"})
}

const sorted = medicine.pharmacies.sort((a,b)=>a.price-b.price)

res.json(sorted)

}catch(error){

res.status(500).json({error:error.message})

}

}


// CHECK REAL TIME AVAILABILITY
exports.checkAvailability = async(req,res)=>{

try{

const name = req.query.name

const medicine = await Medicine.findOne({name})

if(!medicine){
return res.status(404).json({message:"Medicine not found"})
}

const available = medicine.pharmacies.filter(p=>p.stock>0)

res.json(available)

}catch(error){

res.status(500).json({error:error.message})

}

}
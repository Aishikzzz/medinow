const Prescription = require("../models/Prescription")
const Tesseract = require("tesseract.js")

// UPLOAD PRESCRIPTION
exports.uploadPrescription = async(req,res)=>{

try{

const prescription = new Prescription({
user:req.body.user,
file:req.file.path
})

await prescription.save()

res.status(201).json({
message:"Prescription uploaded",
prescription
})

}catch(error){

res.status(500).json({error:error.message})

}

}

// OCR SCAN
exports.scanPrescription = async(req,res)=>{

try{

const result = await Tesseract.recognize(
req.file.path,
"eng"
)

res.json({
text:result.data.text
})

}catch(error){

res.status(500).json({error:error.message})

}

}
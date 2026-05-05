const Review = require("../models/Review")

// ADD REVIEW
exports.addReview = async(req,res)=>{

try{

const review = new Review(req.body)

await review.save()

res.status(201).json({
message:"Review added",
review
})

}catch(error){

res.status(500).json({error:error.message})

}

}

// GET MEDICINE REVIEWS
exports.getReviews = async(req,res)=>{

try{

const reviews = await Review.find({
medicine:req.params.medicineId
}).populate("user","name")

res.json(reviews)

}catch(error){

res.status(500).json({error:error.message})

}

}
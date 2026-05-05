require("dotenv").config()

const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")

const aiRoutes = require("./routes/aiRoutes")
const liveSearchRoutes = require("./routes/liveSearchRoutes")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/medinow")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err))

app.get("/", (req, res) => {
  res.send("MediNow API running")
})

app.get("/api/medicines", (req, res) => {
  res.json([
    { _id: "1", name: "Paracetamol", price: 50 },
    { _id: "2", name: "Crocin", price: 30 },
    { _id: "3", name: "Aspirin", price: 40 },
    { _id: "4", name: "Dolo 650", price: 60 }
  ])
})

app.use("/api/ai", aiRoutes)
app.use("/api/live-search", liveSearchRoutes)

app.listen(5000, () => {
  console.log("Server running on port 5000")
})

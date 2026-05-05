const express = require("express")
const router = express.Router()

const upload = require("../middleware/uploadMiddleware")

const {
uploadPrescription,
scanPrescription
} = require("../controllers/prescriptionController")

router.post("/upload", upload.single("file"), uploadPrescription)

router.post("/scan", upload.single("file"), scanPrescription)

module.exports = router
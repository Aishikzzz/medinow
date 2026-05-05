const express = require("express")
const router = express.Router()

const {
addMedicine,
getMedicines,
searchMedicine,
getByCategory,
getGenericMedicines,
comparePrices,
checkAvailability
} = require("../controllers/medicineController")

// ADD MEDICINE
router.post("/add", addMedicine)

// GET ALL MEDICINES
router.get("/", getMedicines)

// SEARCH MEDICINE
router.get("/search", searchMedicine)

// CATEGORY FILTER
router.get("/category/:category", getByCategory)

// GENERIC MEDICINE SUGGESTION
router.get("/generic", getGenericMedicines)

// PRICE COMPARISON
router.get("/compare", comparePrices)

// CHECK AVAILABILITY
router.get("/availability", checkAvailability)

module.exports = router
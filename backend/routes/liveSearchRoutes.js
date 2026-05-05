const express = require("express")
const router = express.Router()
const { searchMedicineOnGoogle } = require("../services/googleSearchService")

router.get("/", async (req, res) => {
  try {
    const query = req.query?.q?.trim()

    if (!query) {
      return res.status(400).json({ ok: false, message: "Search query is required", results: [] })
    }

    const result = await searchMedicineOnGoogle(query)

    if (!result.ok) {
      return res.status(503).json(result)
    }

    res.json(result)
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message, results: [] })
  }
})

module.exports = router

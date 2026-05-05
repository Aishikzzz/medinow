const express = require("express")
const router = express.Router()
const { askAiPharmacist } = require("../services/aiService")

router.post("/pharmacist", async (req, res) => {
  try {
    const question = req.body?.question?.trim()
    const history = Array.isArray(req.body?.history) ? req.body.history : []

    if (!question) {
      return res.status(400).json({ ok: false, message: "Question is required" })
    }

    const result = await askAiPharmacist({ question, history })

    if (!result.ok) {
      return res.status(503).json({
        ok: false,
        message: result.error || "AI service is not available right now",
        code: result.code || "AI_UNAVAILABLE"
      })
    }

    res.json(result)
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message })
  }
})

module.exports = router

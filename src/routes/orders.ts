import { Router } from "express"
const router = Router()

router.get("/", async (_req, res) => {
  res.json({ items: [] })
})

router.post("/", async (_req, res) => {
  res.status(501).json({ ok: false, message: "Not implemented yet" })
})

export default router

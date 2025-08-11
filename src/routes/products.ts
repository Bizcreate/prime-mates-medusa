import { Router } from "express"
const router = Router()

router.get("/", async (_req, res) => {
  res.json({
    items: [
      { id: "sample-1", title: "Sample Tee", price: 3500, metadata: {} },
      { id: "sample-2", title: "Sample Hoodie", price: 7900, metadata: {} }
    ]
  })
})

export default router

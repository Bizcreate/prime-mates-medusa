import "dotenv/config"
import express from "express"
import cors from "cors"
import productsRouter from "./routes/products"
import ordersRouter from "./routes/orders"
import stripeWebhook from "./webhooks/stripe"

const app = express()

// Stripe needs raw body on that ONE route:
app.post("/webhooks/stripe", express.raw({ type: "application/json" }), stripeWebhook)

// Everything else gets JSON parsing:
app.use(express.json())
app.use(cors())

app.get("/health", (_req, res) => res.json({ ok: true, service: "pm-medusa-backend" }))

app.use("/products", productsRouter)
app.use("/orders", ordersRouter)

const port = Number(process.env.PORT) || 9000
app.listen(port, () => console.log(`Backend listening on :${port}`))

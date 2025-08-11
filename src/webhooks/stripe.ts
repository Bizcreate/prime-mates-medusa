import type { Request, Response } from "express"

export default async function stripeWebhook(req: Request, res: Response) {
  try {
    const len =
      (req as any).rawBody?.length ??
      (req.socket as any)?.bytesRead ??
      0
    console.log("Stripe webhook hit. Raw bytes:", len)
    return res.json({ received: true })
  } catch (e: any) {
    console.error("Stripe webhook error:", e?.message || e)
    return res.status(400).json({ received: false })
  }
}

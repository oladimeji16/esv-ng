import express from 'express'
import prisma from '../prismaClient.js'
import { requireAuth } from '../middleware/auth.js'

const router = express.Router()

// GET /api/orders/mine — logged-in user's own order history
router.get('/mine', requireAuth, async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      where: { customerId: req.user.userId },
      include: { items: true },
      orderBy: { createdAt: 'desc' },
    })
    res.json(orders)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to fetch orders' })
  }
})

export default router
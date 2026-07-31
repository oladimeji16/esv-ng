import express from 'express'
import prisma from '../prismaClient.js'
import { requireAuth, requireAdmin } from '../middleware/auth.js'

const router = express.Router()

// GET /api/products — list all products
router.get('/', async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: 'desc' },
    })
    res.json(products)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to fetch products' })
  }
})

// GET /api/products/:id — get one product
router.get('/:id', async (req, res) => {
  try {
    const product = await prisma.product.findUnique({
      where: { id: req.params.id },
    })
    if (!product) {
      return res.status(404).json({ error: 'Product not found' })
    }
    res.json(product)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to fetch product' })
  }
})

// POST /api/products — create a product (admin use, no auth check yet)
router.post('/', requireAuth, async (req, res) => {
  try {
    const product = await prisma.product.create({
      data: req.body,
    })
    res.status(201).json(product)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to create product' })
  }
})

// PUT /api/products/:id — update a product
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const product = await prisma.product.update({
      where: { id: req.params.id },
      data: req.body,
    })
    res.json(product)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to update product' })
  }
})

// DELETE /api/products/:id — delete a product
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    await prisma.product.delete({
      where: { id: req.params.id },
    })
    res.status(204).send()
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to delete product' })
  }
})

export default router
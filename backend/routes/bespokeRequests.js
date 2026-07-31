import express from 'express'
import prisma from '../prismaClient.js'
import { requireAuth, requireAdmin } from '../middleware/auth.js'

const router = express.Router()

// GET /api/bespoke-requests — list all requests (admin use)
router.get('/', requireAuth, requireAdmin, async (req, res) => {
  try {
    const requests = await prisma.bespokeRequest.findMany({
      orderBy: { createdAt: 'desc' },
    })
    res.json(requests)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to fetch bespoke requests' })
  }
})

// POST /api/bespoke-requests — submit a new request
router.post('/', async (req, res) => {
  try {
    const {
      customerName,
      contact,
      occasion,
      budgetRange,
      fabricPreference,
      measurements,
      referenceImages,
    } = req.body

    if (!customerName || !contact || !occasion || !budgetRange) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    const request = await prisma.bespokeRequest.create({
      data: {
        customerName,
        contact,
        occasion,
        budgetRange,
        fabricPreference: fabricPreference || '',
        measurements: measurements || {},
        referenceImages: referenceImages || [],
      },
    })

    res.status(201).json(request)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to create bespoke request' })
  }
})

// PUT /api/bespoke-requests/:id — update status (admin use)
router.put('/:id', async (req, res) => {
  try {
    const request = await prisma.bespokeRequest.update({
      where: { id: req.params.id },
      data: req.body,
    })
    res.json(request)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to update bespoke request' })
  }
})

export default router
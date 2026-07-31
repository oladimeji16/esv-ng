import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import productsRouter from './routes/products.js'
import bespokeRequestsRouter from './routes/bespokeRequests.js'
import authRouter from './routes/auth.js'
import ordersRouter from './routes/orders.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Esv.ng backend is running' })
})

app.use('/api/products', productsRouter)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

app.use('/api/bespoke-requests', bespokeRequestsRouter)
app.use('/api/auth', authRouter)

app.use('/api/orders', ordersRouter)
app.use('/api/orders', ordersRouter)
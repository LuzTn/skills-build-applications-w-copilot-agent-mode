import express from 'express'
import mongoose from 'mongoose'

const app = express()
const PORT = process.env.PORT || 8000
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/octofit-tracker'

app.use(express.json())

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', port: PORT })
})

app.get('/api/ping', (_req, res) => {
  res.json({ message: 'pong' })
})

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB', MONGO_URI)
    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`)
    })
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error)
    process.exit(1)
  })

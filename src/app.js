import express from 'express'
const app = express()

app.use(express.json())

// 1. POST /posts (Create post)
app.post('/posts', (req, res) => {
  const { image, caption } = req.body
})

export default app

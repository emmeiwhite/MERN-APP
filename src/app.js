import express from 'express'
import multer from 'multer'

const app = express()
app.use(express.json())

const upload = multer({ storage: multer.memoryStorage() })

// 1. POST /posts (Create post)
app.post('/posts', upload.single('image'), async (req, res) => {
  console.log(req.body)
})

export default app

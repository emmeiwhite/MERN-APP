import express from 'express'
import multer from 'multer'
import { uploadFile } from './services/storage.service.js'

const app = express()
app.use(express.json())

const upload = multer({ storage: multer.memoryStorage() })

// 1. POST /posts (Create post)
app.post('/posts', upload.single('image'), async (req, res) => {
  const result = await uploadFile(req.file.buffer)
  console.log(result)
})

export default app

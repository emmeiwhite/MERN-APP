import express from 'express'
import multer from 'multer'
import { uploadFile } from './services/storage.service.js'

import { Post } from './models/post.model.js'

import todoRouter from './routes/todoRoutes.js'
import { errorHandler } from './middleware/errorMiddleware.js'

const app = express()
app.use(express.json())

app.use('/api', todoRouter)

const upload = multer({ storage: multer.memoryStorage() })

// 1. POST /posts (Create post)
app.post('/api/posts', upload.single('image'), async (req, res) => {
  // Very basic validation
  if (!req.file) {
    return res.status(400).json({ message: 'Image is required' })
  }

  if (!req.file.mimetype.startsWith('image')) {
    return res.status(400).json({ message: 'Only images allowed' })
  }

  const result = await uploadFile(req.file.buffer)

  // Now, we will save our post in the database, So Model comes to mind

  const post = await Post.create({
    image: result.url,
    caption: req.body.caption || ''
  })

  res.status(201).json({
    message: 'Post created successfully',
    post
  })
})

// 2. GET /posts
app.get('/api/posts', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 })

    res.status(200).json({
      message: 'posts fetched successfully',
      posts
    })
  } catch (error) {
    res.status(500).json({
      message: 'error fetching posts'
    })
  }
})

// GLOBAL ERROR HANDLER
app.use(errorHandler)
export default app

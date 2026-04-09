import mongoose, { mongo } from 'mongoose'

// 1. Create Schema
const postSchema = new mongoose.Schema({
  image: {
    type: String,
    required: true,
    trim: true
  },
  caption: {
    type: String
  }
})

// 2. Create Model from Schema
const postModel = mongoose.model('post', postSchema)

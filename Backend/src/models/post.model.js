import mongoose from 'mongoose'

// 1. Create Schema
const postSchema = new mongoose.Schema(
  {
    image: {
      type: String,
      required: [true, 'Image url is required'],
      trim: true
    },
    caption: {
      type: String,
      maxlength: 200,
      trim: true
    }
  },
  { timestamps: true }
)

// 2. Create Model from Schema
export const Post = mongoose.model('Post', postSchema)

// 1. Create Schema

import mongoose from 'mongoose'

const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true
    },
    completed: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
)

// 2. Create Model
export const Todo = mongoose.Model('Todo', todoSchema)

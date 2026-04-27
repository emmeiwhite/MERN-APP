import express from 'express'
import { Todo } from '../models/todo.model.js'

// Create Router
const todoRouter = express.Router()

// REST API CONTRACTS

/**1. Create Todo */
todoRouter.post('/todos', async (req, res) => {
  // 1. Basic Validation
  const { title } = req.body

  if (!title) {
    return res.status(400).json({
      message: 'title is empty'
    })
  }

  // If it is there, connect store the resource in the Database
  const todo = await Todo.create({
    title
  })
  // 2. Create Resource (Testing)
  res.status(201).json({
    message: 'Todo Created Successfully!',
    todo
  })
})

export default todoRouter

import express from 'express'
import { Todo } from '../models/todo.model.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { validateTodo } from '../middleware/validateTodos.js'

// Create Router
const todoRouter = express.Router()

// REST API CONTRACTS

/** 1. Create Todo */
todoRouter.post(
  '/todos',
  validateTodo,
  asyncHandler(async (req, res) => {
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
)

/** 2. GET all Todos */
todoRouter.get(
  '/todos',
  asyncHandler(async (req, res) => {
    const todos = await Todo.find({})
    res.status(200).json({
      message: 'success',
      todos
    })
  })
)

/** 3. PUT/PATCH : Update/Edit Resource (Todo) */
todoRouter.patch('/todos/:id', async (req, res) => {
  const { id } = req.params
  const { title, completed } = req.body

  if (!title && completed === undefined) {
    return res.status(400).json({
      message: 'nothing to update!'
    })
  }

  const updatedTodo = await Todo.findByIdAndUpdate(id, { title, completed }, { new: true })

  if (!updatedTodo) {
    return res.status(404).json({
      message: 'Todo not found'
    })
  }

  res.status(200).json({
    message: 'Todo updated',
    todo: updatedTodo
  })
})

/** 4. DELETE  delete a Resource (Todo) */
todoRouter.delete('/todos/:id', async (req, res) => {
  const { id } = req.params

  const deletedTodo = await Todo.findByIdAndDelete(id)

  if (!deletedTodo) {
    return res.status(404).json({
      message: 'Todo not found'
    })
  }

  res.status(200).json({
    message: 'Todo deleted successfully'
  })
})
export default todoRouter

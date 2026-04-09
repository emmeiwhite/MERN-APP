import express from 'express'
import { connectDB } from './db/db.js'
import dotenv from 'dotenv'
dotenv.config()

// 1. Connect DB
connectDB()

const app = express()
app.use(express.json())

export default app

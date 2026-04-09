import express from 'express'
import { connectDB } from './db/db.js'
import dotenv from 'dotenv'
dotenv.config()

connectDB()
const app = express()

export default app

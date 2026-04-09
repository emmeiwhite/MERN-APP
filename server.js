import dotenv from 'dotenv'
import app from './src/app.js'
import { connectDB } from './src/config/db.js'

dotenv.config()

const PORT = process.env.PORT || 3000

// We must wait for DB before starting server
const startServer = async () => {
  try {
    await connectDB() // wait here
    app.listen(PORT, (req, res) => {
      console.log(`Server is listening on PORT: ${PORT}`)
    })
  } catch (error) {
    console.error('Failed to start server:', error.message)
  }
}

startServer()

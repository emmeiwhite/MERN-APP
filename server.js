import dotenv from 'dotenv'
import app from './src/app.js'
import { connectDB } from './src/config/db.js'

dotenv.config()

// connect to DB first
connectDB()

const PORT = process.env.PORT || 3000
app.listen(PORT, (req, res) => {
  console.log(`Server is listening on PORT: ${PORT}`)
})

/*
Load ENV → Connect DB → Start Server
If DB fails → server shouldn’t run
*/

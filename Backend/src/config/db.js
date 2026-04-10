import mongoose from 'mongoose'

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log(`DB connected successfully!`)
  } catch (error) {
    console.log(`Error connecting to DB: ${error.message}`)
    process.exit(1)
  }
}

export { connectDB }

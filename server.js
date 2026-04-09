import app from './src/app.js'

const PORT = 3000 || process.env.PORT
app.listen(PORT, (req, res) => {
  console.log(`Server is listening on PORT: ${PORT}`)
})

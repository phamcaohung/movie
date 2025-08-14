import express from 'express'
import cors from 'cors'
import movieRouters from './routes/movie.routes.js'


const app = express()
app.use(cors())
app.use(express.json())
app.get('/', (req, res) => {
  res.send('<h1>Backend here!</h1>')
})

app.use("/api/v1/movies", movieRouters)

export default app

import app from './server.js'
import mongodb from "mongodb"
import dotenv from "dotenv"
import movieDAO from './dao/movie.dao.js'

async function main() {
  dotenv.config()

  const client = new mongodb.MongoClient(process.env.DATABASE)
  const port = process.env.PORT || 5000
  const hostName = process.env.HOST_NAME
  try {
    await client.connect()
    await movieDAO.injectDB(client)
    app.listen(port, () => {
      console.log(`Server is running on port ${hostName}:${port}`)
    })
  } catch (e) {
    console.error(e)
    process.exit(1)
  }
}
main().catch(console.error) 
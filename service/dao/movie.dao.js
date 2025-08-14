import { ObjectId } from "mongodb"

let moviesCollection

export default class movieDAO {
    static async injectDB(conn) {
        if (moviesCollection)
            return
        try {
            moviesCollection = await conn.db(process.env.DATABASE_NAME).collection("movie")
        } catch (error) {
            console.error(`Unable to establish collection handles: ${error}`)
        }
    }

    static async createMovie(movie) {
        try {
            const result = await moviesCollection.insertOne(movie)
            return result
        } catch (e) {
            throw new Error("Error creating movie: " + e);
        }
    }

    static async getMovies() {
        return await moviesCollection.find({}).toArray()
    }

    static async getMovieById(id) {
        return await moviesCollection.findOne({ _id: new ObjectId(id) })
    }

    static async updateMovie(id, movie) {
        return await moviesCollection.updateOne(
            { _id: new ObjectId(id) },
            { $set: movie }
        )
    }

    static async deleteMovie(id) {
        return await moviesCollection.deleteOne({ _id: new ObjectId(id) })
    }

    static async getMoviesByFilter(filter) {
        const { title, category, type, pageSize, sort } = filter
        const query = {}
        if (title) 
            query.title = { $regex: title.trim(), $options: 'i' }
        if(category)
            query.category = category
        if(type)
            query.type = type
        try {
            const data = await moviesCollection
                        .find(query)
                        .sort(Number(sort) !== 0 ? {released: Number(sort)} : {})
                        .limit(Number(pageSize))
            return data.toArray()
        } catch (e) {
            console.error(`Unable to get movies by filter: ${e}`)
            throw e
        }
    }

}
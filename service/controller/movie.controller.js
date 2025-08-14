import movieDAO from "../dao/movie.dao.js"



export default class movieController {
    static async createMovie(req, res) {
        try {
            const movie = req.body
            const result = await movieDAO.createMovie(movie)
            res.json({ success: true, insertedId: result.insertedId })
        } catch (e) {
            res.status(500).json({ error: e.message })
        }
    }

    static async getMovies(req, res) {
        const movies = await movieDAO.getMovies()
        res.json(movies)
    }
    
    static async getMovieById(req, res) {
        try {
            const movie = await movieDAO.getMovieById(req.params.id)
            if(!movie)
                return res.status(404).json({ error: "Movie not found" })
            // res.json(userMapper(movie, userDTO))
            res.json(movie)   
        } catch (e) {
            res.status(500).json({ error: e.message })
        }
    }
    
    static async updateMovie(req, res) {
        console.log("id: ", req.params.id);
        
        try {
            const result = await movieDAO.updateMovie(req.params.id, req.body)
            console.log("result: ", result);
            
            res.json({ success: result.modifiedCount > 0 })
        } catch (e) {
            res.status(500).json({ error: e.message })
        }
    }

    static async deleteMovie(req, res) {
        try {
            const result = await movieDAO.deleteMovie(req.params.id)
            res.json({ success: result.deletedCount > 0 })
        } catch (e) {
            res.status(500).json({ error: e.message })
        }
    }

    static async getMoviesByFilter(req, res) {
        try {
            const movies = await movieDAO.getMoviesByFilter(req.query)
            res.json(movies)
        } catch (e) {
            res.status(500).json({ error: e.message })
        }
    }
}
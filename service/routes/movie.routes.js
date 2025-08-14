import express from 'express'
import movieController from '../controller/movie.controller.js'

const router = express.Router()

router.route("/create").post(movieController.createMovie)
router.route("/").get(movieController.getMovies)
router.route("/search").get(movieController.getMoviesByFilter)
router.route("/:id")
    .get(movieController.getMovieById)
    .put(movieController.updateMovie)
    .delete(movieController.deleteMovie)


export default router
const CATEGORIES = ["Action", "Comedy", "Horror", "Animation", "Fantasy", "Adventure"]
const TYPE = Object.freeze({
    MOVIE: "Movie",
    SERIES: "Series",
})

export default class Movie {
    constructor({ title, poster, fullplot, released, category = [], type }) {
        if (!Array.isArray(category)) {
            throw new Error("Category must be an array.")
        }
        category.forEach(item => {
            if (!ALLOWED_CATEGORIES.includes(item)) {
                throw new Error(`Invalid category ${item}. Valid values are: ${CATEGORIES.join(", ")}`)
            }
        })

        if (!Object.values(TYPE).includes(type)) {
            throw new Error(`Invalid type ${type}.`);
        }

        this.title = title
        this.poster = poster
        this.fullplot = fullplot
        this.released = released
        this.category = category
        this.type = type
        this.createAt = new Date()
    }
}
import { Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './components/Home'
import CreateMovie from './components/CreateMovie'
import ListMovies from './components/ListMovies'
import MovieDetail from './components/MovieDetail'

function App() {

  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/list-movies" element={<ListMovies />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/create-movie/:id" element={<CreateMovie />} />
        <Route path="/create-movie" element={<CreateMovie />} />
      </Routes>
    </>
  )
}

export default App

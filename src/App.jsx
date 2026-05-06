import "./App.css"
import "bootstrap/dist/css/bootstrap.min.css"
import NetflixNavbar from "./components/NetflixNavbar"
import NetflixFooter from "./components/NetflixFooter"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import NetflixHomepage from "./components/NetflixHomepage"
import TvShows from "./components/TvShows"
import MovieDetails from "./components/MovieDetails"

function App() {
  return (
    <BrowserRouter>
      <NetflixNavbar />
      <Routes>
        <Route path="/" element={<NetflixHomepage />}></Route>
        <Route path="/tvshows" element={<TvShows />}></Route>
        <Route path="/MovieDetails/:movieId" element={<MovieDetails />} />
      </Routes>
      <NetflixFooter />
    </BrowserRouter>
  )
}

export default App

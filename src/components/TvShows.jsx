import { useEffect, useState } from "react"
import { Container, Row, Col } from "react-bootstrap"
import { useNavigate } from "react-router-dom"

const TvShows = function () {
  const [strangersMovies, setStrangersMovies] = useState([])
  const [sherlockMovies, setSherlockMovies] = useState([])

  const navigate = useNavigate()

  const getStrangerThings = () => {
    fetch("https://www.omdbapi.com/?s=Stranger+Things&apikey=6ba8a037")
      .then((response) => {
        if (response.ok) {
          return response.json()
        } else {
          throw new Error("ERRORE NELLA RICEZIONE DEL JSON")
        }
      })

      .then((data) => {
        if (data.Search) {
          console.log("DATI RICEVUTI DALL'API:", data)
          setStrangersMovies(data.Search)
        }
      })

      .catch((error) => {
        console.log("ERRORE NEL CONTATTARE IL SERVER", error)
      })
  }

  const getSherlock = () => {
    fetch("https://www.omdbapi.com/?s=sherlock&apikey=6ba8a037")
      .then((response) => {
        if (response.ok) {
          return response.json()
        } else {
          throw new Error("ERRORE NELLA RICEZIONE DEL JSON")
        }
      })

      .then((data) => {
        if (data.Search) {
          console.log("DATI RICEVUTI DALL'API:", data)
          setSherlockMovies(data.Search)
        }
      })

      .catch((error) => {
        console.log("ERRORE NEL CONTATTARE IL SERVER", error)
      })
  }

  useEffect(() => {
    getStrangerThings()
    getSherlock()
  }, [])

  return (
    <Container fluid className="px-4 py-2 bg-dark text-white">
      <h4>Stranger Things</h4>
      <Row className="flex-nowrap overflow-auto no-scrollbar">
        {strangersMovies.map((movie) => {
          return (
            <Col
              key={movie.imdbID}
              lg={2}
              md={4}
              xs={6}
              className="px-2"
              onClick={() => {
                navigate(`/MovieDetails/${movie.imdbID}`)
              }}
            >
              <img
                src={movie.Poster}
                alt={movie.Title}
                className="movie-landscape"
              />
            </Col>
          )
        })}
      </Row>
      <h4 className="mt-4">Sherlock Holmes</h4>
      <Row className="flex-nowrap overflow-auto no-scrollbar">
        {sherlockMovies.map((movie) => {
          return (
            <Col
              key={movie.imdbID}
              lg={2}
              md={4}
              xs={6}
              className="px-2"
              onClick={() => {
                navigate(`/MovieDetails/${movie.imdbID}`)
              }}
            >
              <img
                src={movie.Poster}
                alt={movie.Title}
                className="movie-landscape"
              />
            </Col>
          )
        })}
      </Row>
    </Container>
  )
}

export default TvShows

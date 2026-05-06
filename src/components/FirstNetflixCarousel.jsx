import { Container, Col, Row } from "react-bootstrap"
import { useState, useEffect } from "react"

const FirstNetflixCarousel = function () {
  const [movies, setMovies] = useState([])

  const FunzioneMovies1 = () => {
    fetch("https://www.omdbapi.com/?s=avengers&apikey=6ba8a037")
      .then((response) => {
        if (response.ok) {
          return response.json()
        } else {
          throw new Error("ERRORE RICEZIONE JSON")
        }
      })

      .then((data) => {
        if (data.Search) {
          setMovies(data.Search)
        }
      })

      .catch((error) => {
        console.log("ERRORE NELLA CHIAMATA", error)
      })
  }

  useEffect(() => {
    FunzioneMovies1()
  }, [])

  const filtroImg = movies.filter((movie, index) => {
    return index >= 0 && index <= 8
  }) //l'ultima immagine è rotta
  return (
    <Container fluid className="px-4 py-2 bg-dark">
      <h4 className="text-white mb-3 pt-2 fs-5">The Avengers</h4>

      <Row className="flex-nowrap overflow-auto no-scrollbar">
        {filtroImg.map((movie) => {
          return (
            <Col key={movie.imdbID} lg={2} md={4} xs={6} className="px-2">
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

export default FirstNetflixCarousel

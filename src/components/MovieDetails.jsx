import { useEffect, useState } from "react"
import { Card, Spinner, Container, Row } from "react-bootstrap"
import { useParams } from "react-router-dom"

const MovieDetails = function () {
  const params = useParams()
  const [movie, setMovie] = useState(null)

  const getMoviesDetails = () => {
    fetch(`https://www.omdbapi.com/?i=${params.movieId}&apikey=6ba8a037`)
      .then((response) => {
        if (response.ok) {
          return response.json()
        } else {
          throw new Error("ERRORE")
        }
      })

      .then((data) => {
        setMovie(data)
      })

      .catch((err) => {
        console.log("errore catch", err)
      })
  }
  useEffect(() => {
    getMoviesDetails()
  }, [params.movieId])

  if (!movie) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
        <p>Caricamento in corso...</p>
      </div>
    )
  }

  return (
    <Container>
      <Row className="justify-content-center my-4">
        <Card style={{ width: "22rem" }}>
          <Card.Img variant="top" src={movie.Poster} alt={movie.Title} />
          <Card.Body>
            <Card.Title>{movie.Title}</Card.Title>
            <Card.Subtitle className="mb-2 text-muted">
              {movie.Year} - {movie.Genre}
            </Card.Subtitle>
          </Card.Body>
        </Card>
      </Row>
    </Container>
  )
}

export default MovieDetails

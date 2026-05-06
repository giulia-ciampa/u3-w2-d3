import FirstNetflixCarousel from "./FirstNetflixCarousel"
import SecondNetflixCarousel from "./SecondNetflixCarousel"
import ThirdNetflixCarousel from "./ThirdNetflixCarousel"
import Genres from "./Genres"

const NetflixHomepage = function () {
  return (
    <>
      <Genres />
      <FirstNetflixCarousel />
      <SecondNetflixCarousel />
      <ThirdNetflixCarousel />
    </>
  )
}

export default NetflixHomepage

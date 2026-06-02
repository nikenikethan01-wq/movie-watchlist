import defaultImg from "../assets/default.png"

export default function render(movieArray) {
  const main = document.querySelector("main")
  const templateContainer = document.querySelector(".movie-template")
  const fragment = document.createDocumentFragment()

  main.innerHTML = ""
  main.className = ""

  movieArray.forEach((movie) => {
    const movieContainer =
      templateContainer.content.firstElementChild.cloneNode(true)
    const img = movieContainer.querySelector("img")
    const Title = movieContainer.querySelector(".movie-title h2")
    const imdbRating = movieContainer.querySelector(".movie-title span")
    const runTime = movieContainer.querySelector(".movie-length")
    const genre = movieContainer.querySelector(".movie-genre")
    const plot = movieContainer.querySelector(".movie-text p")
    if (movie.uuid) movieContainer.dataset.uuid = movie.uuid
    //broken image handling
    img.addEventListener("error", (ev) => {
      ev.target.src = defaultImg
      ev.target.onerror = null // if default image fails to load then ignore
    })
    img.src = movie.Poster
    Title.textContent = movie.Title
    imdbRating.textContent = `⭐${movie.imdbRating}`
    runTime.textContent = movie.Runtime
    genre.textContent = movie.Genre
    plot.textContent = movie.Plot
    fragment.append(movieContainer)
  })
  main.append(fragment)
}

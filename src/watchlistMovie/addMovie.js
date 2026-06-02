import dataModule from "../data/data.js"

export default function addMovie(divItem) {
  const Poster = divItem.querySelector(".movie-content img").src
  const Title = divItem.querySelector(".movie-title h2").textContent
  const imdbRating = divItem.querySelector(".movie-title span").textContent
  const Runtime = divItem.querySelector(".movie-length").textContent
  const Genre = divItem.querySelector(".movie-genre").textContent
  const Plot = divItem.querySelector(".movie-text").textContent
  const uuid = crypto.randomUUID()

  dataModule.addItems({
    uuid,
    Poster,
    Title,
    imdbRating,
    Runtime,
    Genre,
    Plot,
  })
  localStorage.setItem("data", JSON.stringify(dataModule.getData()))
}

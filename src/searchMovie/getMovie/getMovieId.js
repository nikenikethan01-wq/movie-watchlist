import { renderMovieNotFound } from "../../render/renderDefault.js"

export default async function getMovieId(movieToSearch) {
  const moviesIds = []
  try {
    const response = await fetch(
      `https://omdbapi.com/?apikey=5bf5853e&s=${movieToSearch}`,
    )
    if (!response.ok) throw new Error(response.status)
    const data = await response.json()
    if (data.Response === "False") {
      renderMovieNotFound()
      throw new Error(data.Error)
    }
    for (const movie of data.Search) {
      moviesIds.push(movie.imdbID)
    }
  } catch (error) {
    console.log(error)
    return
  }
  return moviesIds
}

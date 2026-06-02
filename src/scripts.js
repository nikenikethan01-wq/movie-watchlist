import "./styles.css"
import getMovieId from "./searchMovie/getMovie/getMovieId.js"
import getMovieInfo from "./searchMovie/getMovie/getMovieInfo.js"
import render from "./render/render.js"
import dataModule from "./data/data.js"
import addMovie from "./watchlistMovie/addMovie.js"
import { renderEmptyIndex } from "./render/renderDefault.js"
import { renderEmptyWatchlist } from "./render/renderDefault.js"
import removeMovie from "./watchlistMovie/removeMovie.js"
import hydrateFromLocalStorage from "./localstorage/hydrateFromLocalStorage.js"

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body
  if (body.dataset.page === "watchlist") {
    hydrateFromLocalStorage()
    if (dataModule.isEmpty()) {
      renderEmptyWatchlist()
      return
    }
    render(dataModule.getData())
  }
  if (body.dataset.page === "index") renderEmptyIndex()
})

document.addEventListener("click", async (ev) => {
  if (ev.target.matches(".search-btn")) {
    const inputValue = document.querySelector("input").value
    if (!inputValue) return

    const IDs = await getMovieId(inputValue)
    if (!IDs) return

    const movies = await getMovieInfo(IDs)
    render(movies)
  }

  if (ev.target.matches(".add-btn")) {
    const divItem = ev.target.closest(".movie-container")
    ev.target.classList.add("checkedButton")
    addMovie(divItem)
  }

  if (ev.target.matches(".remove-btn")) {
    const targetUUID = ev.target.closest(".movie-container").dataset.uuid
    removeMovie(targetUUID)
    hydrateFromLocalStorage()
    render(dataModule.getData())
    if (dataModule.isEmpty()) renderEmptyWatchlist()
  }

  if (ev.target.matches(".watchlist-add-btn")) {
    window.location.href = "index.html"
  }
})

import emptyWatchlist from "../assets/empty-watchlist.png"
import movieNotFoundImg from "../assets/movieNotFoundImg.png"
const main = document.querySelector("main")
function renderEmptyIndex() {
  main.className = ""
  main.classList.add("empty-index")
}

function renderEmptyWatchlist() {
  main.className = ""
  main.classList.add("empty-watchlist")
  const img = document.createElement("img")
  img.src = emptyWatchlist
  const icon = document.createElement("i")
  icon.classList.add("fa-solid", "fa-circle-plus")
  const btn = document.createElement("button")
  btn.textContent = " Let's add some movies!"
  btn.className = "watchlist-add-btn"
  btn.prepend(icon)
  main.append(img, btn)
}

function renderMovieNotFound() {
  const main = document.querySelector("main")
  main.style.backgroundImage = `url("${movieNotFoundImg}")`
}

export { renderEmptyIndex, renderEmptyWatchlist, renderMovieNotFound }

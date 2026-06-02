import dataModule from "../data/data.js"
import hydrateFromLocalStorage from "../localstorage/hydrateFromLocalStorage.js"
export default function deleteMovie(movieId) {
  hydrateFromLocalStorage()
  dataModule.removeItem(movieId)
  localStorage.setItem("data", JSON.stringify(dataModule.getData()))
}

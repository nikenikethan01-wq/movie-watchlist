import dataModule from "../data/data.js"
export default function hydrateFromLocalStorage() {
  const localStorageData = JSON.parse(localStorage.getItem("data")) || []
  dataModule.clearArray()
  dataModule.addItems(...localStorageData)
}

const dataModule = (function () {
  const data = []

  function isEmpty() {
    return data.length === 0
  }

  function getData() {
    return [...data]
  }

  function addItems(...items) {
    data.push(...items)
  }

  function removeItem(id) {
    const index = data.findIndex((item) => item.uuid === id)
    if (index < 0) return
    data.splice(index, 1)
  }

  function clearArray() {
    data.splice(0)
  }

  return {
    getData,
    addItems,
    isEmpty,
    removeItem,
    clearArray,
  }
})()

export default dataModule

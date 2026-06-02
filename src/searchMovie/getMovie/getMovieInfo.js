export default async function getMovieInfo(movieIds) {
  const promises = movieIds.map(async (movie) => {
    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=5bf5853e&i=${movie}`,
      )
      if (!response.ok) throw new Error(response.status)
      return response.json()
    } catch (error) {
      console.log(error)
      return
    }
  })
  const movieObj = await Promise.all(promises)
  return movieObj
}

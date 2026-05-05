const GOOGLE_SEARCH_API_URL = "https://www.googleapis.com/customsearch/v1"

exports.searchMedicineOnGoogle = async (query) => {
  const apiKey = process.env.GOOGLE_SEARCH_API_KEY
  const engineId = process.env.GOOGLE_SEARCH_ENGINE_ID

  if (!apiKey || !engineId) {
    return {
      ok: false,
      error: "Google search credentials are missing",
      results: []
    }
  }

  const searchUrl = new URL(GOOGLE_SEARCH_API_URL)
  searchUrl.searchParams.set("key", apiKey)
  searchUrl.searchParams.set("cx", engineId)
  searchUrl.searchParams.set("q", `${query} medicine OR pharmacy OR drug`)
  searchUrl.searchParams.set("num", "8")

  const response = await fetch(searchUrl.toString())

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Google search request failed: ${response.status} ${errorText}`)
  }

  const data = await response.json()

  const results = (data.items || []).map((item, index) => {
    const pagemapImage = item.pagemap?.cse_image?.[0]?.src
      || item.pagemap?.cse_thumbnail?.[0]?.src
      || ""

    return {
      id: item.cacheId || `${index}-${item.link}`,
      title: item.title,
      link: item.link,
      snippet: item.snippet,
      image: pagemapImage,
      displayLink: item.displayLink
    }
  })

  return {
    ok: true,
    results
  }
}

import React, { useEffect, useMemo, useState } from "react"
import axios from "axios"
import { useSearchParams } from "react-router-dom"
import MedicineCard from "../components/MedicineCard"
import { medicineCatalog, mergeCatalogWithApiMedicines } from "../data/medicineCatalog"

const prescriptionCategories = new Set(["Diabetes", "Heart Care", "General Care"])

function Medicines({ addToCart, startCheckout, toggleWishlist, isWishlisted }) {
const [medicines, setMedicines] = useState([])
const [searchParams, setSearchParams] = useSearchParams()
const [search, setSearch] = useState(searchParams.get("search") || "")
const [selectedCategory, setSelectedCategory] = useState("All")
const [selectedFilter, setSelectedFilter] = useState("all")
const [sortBy, setSortBy] = useState("relevance")
const [loading, setLoading] = useState(true)
const [error, setError] = useState("")
const [externalResults, setExternalResults] = useState([])
const [externalStatus, setExternalStatus] = useState("")

useEffect(() => {
  setSearch(searchParams.get("search") || "")
}, [searchParams])

useEffect(() => {
  let isMounted = true

  axios.get("http://localhost:5000/api/medicines")
    .then((res) => {
      if (!isMounted) {
        return
      }

      const safeMedicines = Array.isArray(res.data) && res.data.length > 0
        ? mergeCatalogWithApiMedicines(res.data)
        : medicineCatalog
      setMedicines(safeMedicines)
      setError("")
    })
    .catch(() => {
      if (!isMounted) {
        return
      }

      setMedicines(medicineCatalog)
      setError("")
    })
    .finally(() => {
      if (isMounted) {
        setLoading(false)
      }
    })

  return () => {
    isMounted = false
  }
}, [])

useEffect(() => {
  const trimmedSearch = search.trim()

  if (!trimmedSearch) {
    setExternalResults([])
    setExternalStatus("")
    return
  }

  const timeoutId = window.setTimeout(async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/live-search?q=${encodeURIComponent(trimmedSearch)}`)
      const data = await response.json()

      if (response.ok && data.ok) {
        setExternalResults(data.results || [])
        setExternalStatus("")
        return
      }

      setExternalResults([])
      setExternalStatus("Live Google medicine search is not configured yet.")
    } catch {
      setExternalResults([])
      setExternalStatus("Live Google medicine search is not available right now.")
    }
  }, 500)

  return () => window.clearTimeout(timeoutId)
}, [search])

const categories = useMemo(() => ["All", ...Array.from(new Set(medicines.map((medicine) => medicine.category)))], [medicines])

const filteredMedicines = useMemo(() => {
  const trimmedSearch = search.toLowerCase().trim()

  let nextMedicines = medicines.filter((medicine) =>
    [medicine.name, medicine.category, medicine.shortDescription, medicine.composition]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(trimmedSearch))
  )

  if (selectedCategory !== "All") {
    nextMedicines = nextMedicines.filter((medicine) => medicine.category === selectedCategory)
  }

  if (selectedFilter === "prescription") {
    nextMedicines = nextMedicines.filter((medicine) => prescriptionCategories.has(medicine.category))
  }

  if (selectedFilter === "fast") {
    nextMedicines = nextMedicines.filter((medicine) => ["Pain Relief", "Allergy Care", "General Care"].includes(medicine.category))
  }

  if (selectedFilter === "trusted") {
    nextMedicines = nextMedicines.filter((medicine) => medicine.brandType === "Generic" || medicine.brandType === "Branded")
  }

  if (sortBy === "price-low") {
    nextMedicines = [...nextMedicines].sort((a, b) => a.price - b.price)
  }

  if (sortBy === "price-high") {
    nextMedicines = [...nextMedicines].sort((a, b) => b.price - a.price)
  }

  if (sortBy === "name") {
    nextMedicines = [...nextMedicines].sort((a, b) => a.name.localeCompare(b.name))
  }

  return nextMedicines
}, [medicines, search, selectedCategory, selectedFilter, sortBy])

const handleSearchChange = (e) => {
  const nextValue = e.target.value

  setSearch(nextValue)

  if (nextValue.trim()) {
    setSearchParams({ search: nextValue })
    return
  }

  setSearchParams({})
}

return (
<div className="max-w-7xl mx-auto px-4 py-10">
<section data-reveal className="glass-card relative overflow-hidden rounded-[30px] border border-[#b6d3c0] bg-[linear-gradient(135deg,rgba(233,240,225,0.92)_0%,rgba(207,227,212,0.82)_56%,rgba(223,234,221,0.88)_100%)] px-6 py-8 shadow-[0_18px_40px_rgba(35,83,71,0.12)] backdrop-blur-xl md:px-8">
  <div className="absolute inset-x-0 top-0 h-1.5 bg-[linear-gradient(90deg,#051f20_0%,#163832_45%,#235347_75%,#8eb69b_100%)]" />
  <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#527565]">Medicine Store</p>
      <h2 className="mt-2 text-3xl font-extrabold text-[#102e28]">
        Browse medicines like a real retail pharmacy
      </h2>
      <p className="mt-3 max-w-2xl text-[#557668]">
        Search by product name or composition, filter by care need, and look for trust markers like fast delivery, verified guidance, and prescription-required products.
      </p>
    </div>

    <div className="w-full lg:max-w-xl">
      <div className="floating-search glass-card rounded-[24px] border border-[#b6d3c0] bg-[linear-gradient(135deg,rgba(237,244,232,0.9)_0%,rgba(207,227,212,0.72)_100%)] p-2 backdrop-blur-xl">
        <input
          type="text"
          placeholder="Search medicine, category or composition"
          className="w-full rounded-2xl bg-transparent px-4 py-3 text-[#163832] outline-none placeholder:text-[#698a7b]"
          value={search}
          onChange={handleSearchChange}
        />
      </div>
    </div>
  </div>

  <div className="mt-6 flex flex-wrap gap-3">
    <span className="vfx-badge glow-pill rounded-full border border-[#9fc0ae] bg-[linear-gradient(135deg,#f8fcf5_0%,#dcebd9_100%)] px-4 py-2 text-sm font-semibold text-[#29463a] shadow-[0_12px_24px_rgba(142,182,155,0.24)]">{filteredMedicines.length} products</span>
    <span className="rounded-full border border-[#bdd6c7] bg-[linear-gradient(135deg,rgba(248,252,245,0.96)_0%,rgba(223,236,221,0.92)_100%)] px-4 py-2 text-sm text-[#46685a] shadow-[0_10px_20px_rgba(142,182,155,0.18)]">Fast delivery options</span>
    <span className="rounded-full border border-[#bdd6c7] bg-[linear-gradient(135deg,rgba(248,252,245,0.96)_0%,rgba(223,236,221,0.92)_100%)] px-4 py-2 text-sm text-[#46685a] shadow-[0_10px_20px_rgba(142,182,155,0.18)]">Prescription-aware browsing</span>
    <span className="rounded-full border border-[#bdd6c7] bg-[linear-gradient(135deg,rgba(248,252,245,0.96)_0%,rgba(223,236,221,0.92)_100%)] px-4 py-2 text-sm text-[#46685a] shadow-[0_10px_20px_rgba(142,182,155,0.18)]">Trust-first catalogue</span>
  </div>

  <div className="mt-6 flex flex-wrap gap-3">
    {categories.map((category) => (
      <button
        key={category}
        type="button"
        className={`filter-chip rounded-full px-4 py-2 text-sm font-semibold transition ${selectedCategory === category ? "border border-[#7ca896]/55 bg-[linear-gradient(135deg,#9ac4ab_0%,#dff0e3_100%)] text-[#14352d] shadow-[0_14px_28px_rgba(122,167,146,0.26)]" : "border border-[#c4dbcc] bg-[linear-gradient(135deg,rgba(248,252,245,0.94)_0%,rgba(228,239,226,0.88)_100%)] text-[#557668] shadow-[0_8px_18px_rgba(142,182,155,0.14)] hover:shadow-[0_12px_22px_rgba(142,182,155,0.18)]"}`}
        onClick={() => setSelectedCategory(category)}
      >
        {category}
      </button>
    ))}
  </div>

  <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_auto_auto] lg:items-center">
    <div className="flex flex-wrap gap-3">
      {[
        { id: "all", label: "All products" },
        { id: "trusted", label: "Trusted picks" },
        { id: "fast", label: "Fast delivery" },
        { id: "prescription", label: "Prescription aware" }
      ].map((filter) => (
        <button
          key={filter.id}
          type="button"
        className={`filter-chip rounded-full px-4 py-2 text-sm font-semibold transition ${selectedFilter === filter.id ? "border border-[#7ca896]/55 bg-[linear-gradient(135deg,#eff8ee_0%,#d8ead9_100%)] text-[#163832] shadow-[0_12px_24px_rgba(122,167,146,0.22)]" : "border border-[#c4dbcc] bg-[linear-gradient(135deg,rgba(248,252,245,0.94)_0%,rgba(228,239,226,0.88)_100%)] text-[#557668] shadow-[0_8px_18px_rgba(142,182,155,0.14)] hover:shadow-[0_12px_22px_rgba(142,182,155,0.18)]"}`}
          onClick={() => setSelectedFilter(filter.id)}
        >
          {filter.label}
        </button>
      ))}
    </div>

    <div className="rounded-full border border-[#bdd6c7] bg-[linear-gradient(135deg,rgba(248,252,245,0.96)_0%,rgba(223,236,221,0.92)_100%)] px-4 py-2 text-sm font-semibold text-[#46685a] shadow-[0_10px_20px_rgba(142,182,155,0.18)]">
      Secure guidance
    </div>

    <select
      className="rounded-2xl border border-[#bdd6c7] bg-[linear-gradient(135deg,#f8fcf5_0%,#e2efe0_100%)] px-4 py-3 text-sm text-[#163832] outline-none shadow-[0_12px_22px_rgba(142,182,155,0.16)]"
      value={sortBy}
      onChange={(e) => setSortBy(e.target.value)}
    >
      <option value="relevance">Sort: Relevance</option>
      <option value="price-low">Price: Low to High</option>
      <option value="price-high">Price: High to Low</option>
      <option value="name">Name: A to Z</option>
    </select>
  </div>

  {error ? <p className="mt-5 rounded-2xl border border-[#d7b98f] bg-[#f0dfc8] px-4 py-3 text-sm text-[#72563c]">{error}</p> : null}
  {loading ? <p className="mt-5 text-sm text-[#557668]">Loading medicines...</p> : null}
</section>

<div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4" data-reveal>
{filteredMedicines.length > 0 ? (
  filteredMedicines.map((medicine) => (
    <MedicineCard key={medicine._id} medicine={medicine} addToCart={addToCart} startCheckout={startCheckout} toggleWishlist={toggleWishlist} isWishlisted={isWishlisted}/>
  ))
) : (
  <div className="rounded-[24px] border border-[#3f6f61] bg-[linear-gradient(135deg,rgba(22,56,50,0.92)_0%,rgba(35,83,71,0.82)_100%)] p-6 shadow-sm">
    <p className="font-semibold text-[#f2f7ea]">No medicines found</p>
    <p className="mt-2 text-sm text-[#c1d4ca]">Try another keyword, category or trust filter.</p>
  </div>
)}
</div>

{search.trim() ? (
  <section data-reveal className="glass-card mt-10 rounded-[30px] border border-[#2f5348] bg-[linear-gradient(135deg,rgba(11,43,38,0.94)_0%,rgba(22,56,50,0.9)_60%,rgba(35,83,71,0.84)_100%)] px-6 py-8 shadow-[0_18px_40px_rgba(5,31,32,0.16)] backdrop-blur-xl">
    <div className="flex items-end justify-between gap-4">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b9d8c4]">Live Search</p>
        <h3 className="mt-2 text-2xl font-extrabold text-[#f2f7ea]">Broader medicine results</h3>
        <p className="mt-2 text-sm text-[#c1d4ca]">External search can support discovery when you want broader medicine references beyond the local store catalogue.</p>
      </div>
    </div>

    {externalStatus ? <p className="mt-4 text-sm text-[#c3d7ce]">{externalStatus}</p> : null}

    {externalResults.length > 0 ? (
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {externalResults.map((result) => (
          <a
            key={result.id}
            href={result.link}
            target="_blank"
            rel="noreferrer"
            className="flex gap-4 rounded-[24px] border border-[#3f6f61] bg-[linear-gradient(135deg,rgba(22,56,50,0.88)_0%,rgba(35,83,71,0.78)_100%)] p-4 transition hover:shadow-md"
          >
            <img
              src={result.image || "https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=800"}
              alt={result.title}
              className="h-24 w-24 rounded-2xl object-cover"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b9d8c4]">{result.displayLink}</p>
              <h4 className="mt-1 font-extrabold text-[#f2f7ea]">{result.title}</h4>
              <p className="mt-2 text-sm text-[#c1d4ca]">{result.snippet}</p>
            </div>
          </a>
        ))}
      </div>
    ) : null}
  </section>
) : null}
</div>
)
}

export default Medicines

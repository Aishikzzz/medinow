import React from "react"
import { Link } from "react-router-dom"
import MedicineCard from "./MedicineCard"
import { getShelfMedicines, homepageShelves, medicineCatalog } from "../data/medicineCatalog"

function ProductShelves({ medicines = medicineCatalog, addToCart, startCheckout }) {
return (
<section className="max-w-7xl mx-auto px-4 py-12">
  <div className="mb-8 flex items-end justify-between gap-4">
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#667342]">Curated Shelves</p>
      <h2 className="mt-2 text-3xl font-extrabold text-slate-900">Clean product shelves that feel like a real pharmacy</h2>
    </div>
    <Link to="/medicines" className="rounded-full border border-[#dde2cd] bg-[#fffdf7] px-4 py-2 text-sm font-semibold text-[#505d33] shadow-sm transition hover:bg-[#f5f1e7]">
      Explore all products
    </Link>
  </div>

  <div className="space-y-10">
    {homepageShelves.map((shelf) => {
      const items = getShelfMedicines(shelf, medicines)

      return (
        <section key={shelf.id} className="soft-rise relative overflow-hidden rounded-[30px] border border-[#dde2cd] bg-[linear-gradient(135deg,#f8f3e9_0%,#eef2dd_42%,#ffffff_100%)] p-6 shadow-[0_18px_40px_rgba(58,64,38,0.08)]">
          <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-white/35 blur-2xl" />
          <div className="mb-6 flex flex-col gap-3 border-b border-white/70 pb-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="text-2xl font-extrabold text-slate-900">{shelf.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{shelf.subtitle}</p>
            </div>
            <span className="rounded-full bg-white/85 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#667342]">
              Staff picks
            </span>
          </div>

          <div className="relative grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {items.map((medicine) => (
              <MedicineCard
                key={medicine._id}
                medicine={medicine}
                addToCart={addToCart}
                startCheckout={startCheckout}
              />
            ))}
          </div>
        </section>
      )
    })}
  </div>
</section>
)
}

export default ProductShelves

import React, { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { FaHeart, FaRegHeart } from "react-icons/fa"
import { getProductImage } from "../utils/productImages"

const prescriptionCategories = new Set(["Diabetes", "Heart Care", "General Care"])

function MedicineCard({ medicine, addToCart, startCheckout, toggleWishlist, isWishlisted }){
const [justAdded, setJustAdded] = useState(false)
const navigate = useNavigate()

useEffect(() => {
let timerId

if (justAdded) {
  timerId = window.setTimeout(() => {
    setJustAdded(false)
  }, 1500)
}

return () => {
  if (timerId) {
    window.clearTimeout(timerId)
  }
}
}, [justAdded])

const handleAddToCart = () => {
addToCart?.(medicine)
setJustAdded(true)
}

const handleBuyNow = () => {
startCheckout?.([{ ...medicine, quantity: 1 }], "direct")
navigate("/checkout")
}

const requiresPrescription = prescriptionCategories.has(medicine.category)
const hasFastDelivery = ["Pain Relief", "Allergy Care", "General Care"].includes(medicine.category)
const savedToWishlist = isWishlisted?.(medicine._id)

return(

<div data-reveal className="medicine-card group glass-card overflow-hidden rounded-[28px] border border-[#dde2cd] bg-white/86 shadow-[0_12px_28px_rgba(58,64,38,0.08)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_24px_52px_rgba(58,64,38,0.16)]">
<Link to={`/medicines/${medicine.slug || medicine._id}`} className="relative block overflow-hidden bg-[#f7f4ea]">
  <div className="absolute left-4 top-4 z-10 flex flex-wrap gap-2">
    <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#667342] shadow">
      {medicine.category}
    </span>
    {requiresPrescription ? (
      <span className="rounded-full bg-[#f6eadc] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7b7452] shadow">
        Rx aware
      </span>
    ) : null}
  </div>
  <button
    type="button"
    className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-[#295044] shadow"
    onClick={(event) => {
      event.preventDefault()
      toggleWishlist?.(medicine)
    }}
    aria-label={savedToWishlist ? "Remove from wishlist" : "Add to wishlist"}
  >
    {savedToWishlist ? <FaHeart size={16} className="text-[#c25b75]" /> : <FaRegHeart size={16} />}
  </button>
  <img
    src={getProductImage(medicine)}
    alt={medicine.name}
    className="h-52 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
  />
</Link>

<div className="p-5">
  <div className="flex items-start justify-between gap-3">
    <div>
      <Link to={`/medicines/${medicine.slug || medicine._id}`} className="block text-lg font-extrabold text-slate-900 transition hover:text-[#667342]">
        {medicine.name}
      </Link>
      <p className="mt-2 text-sm text-slate-500">{medicine.composition}</p>
    </div>
    <span className="rounded-full bg-[#eef2dd] px-3 py-1 text-xs font-semibold text-[#505d33]">
      {medicine.brandType}
    </span>
  </div>

  <div className="mt-4 flex flex-wrap gap-2">
    <span className="vfx-badge rounded-full bg-[#eef2dd] px-3 py-1 text-xs font-semibold text-[#859466]">Verified guidance</span>
    {hasFastDelivery ? <span className="glow-pill rounded-full bg-[#f2efe3] px-3 py-1 text-xs font-semibold text-[#667342]">Fast delivery</span> : null}
  </div>

  {medicine.shortDescription ? <p className="mt-4 text-sm leading-6 text-slate-600">{medicine.shortDescription}</p> : null}

  <div className="mt-5 flex items-end justify-between gap-4 rounded-[20px] bg-[#f7f4ea] px-4 py-3">
    <div>
      <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Price</p>
      <p className="mt-1 text-2xl font-extrabold text-slate-900">Rs. {medicine.price}</p>
    </div>
    <Link to={`/medicines/${medicine.slug || medicine._id}`} className="text-sm font-semibold text-[#667342]">
      View details
    </Link>
  </div>

  <div className="mt-5 flex gap-3">
    <button
      className={`accent-action flex-1 rounded-2xl px-4 py-3 font-semibold text-white transition ${justAdded ? "bg-[#8eb69b]" : "bg-[#163832]"}`}
      onClick={handleAddToCart}
    >
      {justAdded ? "Added" : "Add to Cart"}
    </button>

    <button
      className="accent-action rounded-2xl border border-[#d8ccb1] bg-[linear-gradient(135deg,#f7f1e3_0%,#ece4ce_100%)] px-4 py-3 font-semibold text-[#6c5d3e]"
      onClick={handleBuyNow}
    >
      Buy Now
    </button>
  </div>
</div>

</div>

)

}

export default MedicineCard

import React, { useEffect, useMemo, useState } from "react"
import axios from "axios"
import { Link, useNavigate, useParams } from "react-router-dom"
import {
  returnReplacementPolicy,
  findMedicineBySlugOrId,
  getAlternativeMedicines,
  getEstimatedDeliveryWindow,
  getHighlightedOfferForMedicine,
  getMedicineRating,
  getMedicineReviews,
  getPeopleAlsoBuy,
  medicineCatalog,
  mergeCatalogWithApiMedicines
} from "../data/medicineCatalog"
import { calculateOfferSummary, deliveryOptions } from "../utils/orders"
import { getProductImage } from "../utils/productImages"
import { FaHeart, FaRegHeart } from "react-icons/fa"

function MedicineDetails({ addToCart, startCheckout, isFirstOrder, toggleWishlist, isWishlisted }) {
const { medicineId } = useParams()
const [medicine, setMedicine] = useState(() => findMedicineBySlugOrId(medicineId))
const [relatedMedicines, setRelatedMedicines] = useState(medicineCatalog)
const [loading, setLoading] = useState(true)
const navigate = useNavigate()

useEffect(() => {
  let isMounted = true

  axios.get("http://localhost:5000/api/medicines")
    .then((res) => {
      if (!isMounted) {
        return
      }

      const mergedMedicines = Array.isArray(res.data) && res.data.length > 0
        ? mergeCatalogWithApiMedicines(res.data)
        : medicineCatalog

      setRelatedMedicines(mergedMedicines)
      setMedicine(findMedicineBySlugOrId(medicineId, mergedMedicines) || findMedicineBySlugOrId(medicineId, medicineCatalog))
    })
    .catch(() => {
      if (isMounted) {
        setRelatedMedicines(medicineCatalog)
        setMedicine(findMedicineBySlugOrId(medicineId, medicineCatalog))
      }
    })
    .finally(() => {
      if (isMounted) {
        setLoading(false)
      }
    })

  return () => {
    isMounted = false
  }
}, [medicineId])

const handleBuyNow = () => {
  startCheckout([{ ...medicine, quantity: 1 }], "direct")
  navigate("/checkout")
}

const alternatives = useMemo(() => getAlternativeMedicines(medicine?._id || medicineId, relatedMedicines), [medicine, medicineId, relatedMedicines])
const peopleAlsoBuy = useMemo(() => getPeopleAlsoBuy(medicine?._id || medicineId, relatedMedicines), [medicine, medicineId, relatedMedicines])
const reviews = useMemo(() => getMedicineReviews(medicine), [medicine])
const rating = getMedicineRating(medicine)
const offerPreview = calculateOfferSummary({
  subtotal: medicine?.price || 0,
  deliveryCharge: deliveryOptions.fast.charge,
  isFirstOrder
})
const savedToWishlist = isWishlisted?.(medicine?._id)

if (loading && !medicine) {
  return <div className="max-w-6xl mx-auto px-4 py-10">Loading medicine details...</div>
}

if (!medicine) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <p className="mb-4">Medicine not found.</p>
      <Link className="font-semibold text-[#667342]" to="/medicines">Back to medicines</Link>
    </div>
  )
}

return (
<div className="max-w-6xl mx-auto px-4 py-10">
  <Link className="font-semibold text-[#667342]" to="/medicines">Back to medicines</Link>

  <div className="mt-6 grid gap-8 xl:grid-cols-[1.06fr_0.94fr]">
    <div className="rounded-[30px] border border-[#dde2cd] bg-[linear-gradient(135deg,rgba(237,242,221,0.94)_0%,rgba(247,241,227,0.92)_100%)] p-6 shadow-[0_18px_50px_rgba(58,64,38,0.08)]">
      <div className="grid gap-6 lg:grid-cols-[0.94fr_1.06fr]">
        <div>
          <div className="overflow-hidden rounded-[26px] bg-[#f7f1e3]">
            <img
              src={getProductImage(medicine)}
              alt={medicine.name}
              className="h-[360px] w-full object-cover"
            />
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-[20px] border border-[#dde2cd] bg-white/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5f827c]">ETA</p>
              <p className="mt-2 text-lg font-extrabold text-slate-900">{getEstimatedDeliveryWindow(medicine)}</p>
            </div>
            <div className="rounded-[20px] border border-[#dde2cd] bg-white/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5f827c]">Rating</p>
              <p className="mt-2 text-lg font-extrabold text-slate-900">{rating.toFixed(1)} / 5</p>
            </div>
            <div className="rounded-[20px] border border-[#dde2cd] bg-white/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5f827c]">Type</p>
              <p className="mt-2 text-lg font-extrabold text-slate-900">{medicine.brandType}</p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#eef2dd] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#667342]">
              {medicine.category}
            </span>
            <span className="rounded-full bg-[#f6eadc] px-3 py-1 text-xs font-semibold text-[#7b7452]">
              Pharmacy reviewed info
            </span>
          </div>

          <h1 className="mt-4 text-4xl font-bold text-slate-900">{medicine.name}</h1>
          <p className="mt-3 text-xl text-slate-700">Rs. {medicine.price}</p>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">{medicine.description}</p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[20px] border border-[#dde2cd] bg-white/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5f827c]">Ingredients / composition</p>
              <p className="mt-2 font-semibold text-slate-900">{medicine.composition}</p>
            </div>
            <div className="rounded-[20px] border border-[#dde2cd] bg-white/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5f827c]">Offer applied</p>
              <p className="mt-2 font-semibold text-slate-900">{getHighlightedOfferForMedicine(medicine, isFirstOrder)}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              className="rounded-2xl bg-[#163832] px-5 py-3 font-semibold text-white"
              onClick={() => addToCart?.(medicine)}
            >
              Add to Cart
            </button>
            <button
              className="rounded-2xl bg-[linear-gradient(135deg,#8eb69b_0%,#667342_100%)] px-5 py-3 font-semibold text-white"
              onClick={handleBuyNow}
            >
              Buy Now
            </button>
            <button
              className="inline-flex items-center gap-2 rounded-2xl border border-[#c4dbcc] bg-white/65 px-5 py-3 font-semibold text-[#234438]"
              onClick={() => toggleWishlist?.(medicine)}
            >
              {savedToWishlist ? <FaHeart size={16} className="text-[#c25b75]" /> : <FaRegHeart size={16} />}
              <span>{savedToWishlist ? "Saved" : "Save to Wishlist"}</span>
            </button>
          </div>

          <div className="mt-6 rounded-[22px] border border-[#dde2cd] bg-[linear-gradient(135deg,#f7f1e3_0%,#eef2dd_100%)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#667342]">Delivery & savings preview</p>
                <p className="mt-2 text-lg font-bold text-slate-900">Priority delivery available in {getEstimatedDeliveryWindow(medicine)}</p>
              </div>
              <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-[#667342] shadow-sm">
                Fast fulfilment
              </span>
            </div>
            <div className="mt-4 space-y-2 text-sm text-slate-600">
              <div className="flex justify-between"><span>Product subtotal</span><span>Rs. {medicine.price}</span></div>
              <div className="flex justify-between"><span>Priority delivery</span><span>Rs. {deliveryOptions.fast.charge}</span></div>
              {offerPreview.appliedOffers.length > 0 ? offerPreview.appliedOffers.map((offer) => (
                <div key={offer.id} className="flex justify-between text-emerald-700">
                  <span>{offer.label}</span>
                  <span>- Rs. {offer.savings}</span>
                </div>
              )) : (
                <div className="flex justify-between text-[#7b7452]">
                  <span>Offer note</span>
                  <span>Add more items to unlock bigger savings</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-[22px] bg-white/60 p-5">
          <h2 className="text-lg font-semibold text-slate-900">Dosage and use info</h2>
          <p className="mt-3 text-sm leading-7 text-slate-700">{medicine.howToUse}</p>
          <p className="mt-3 text-sm leading-7 text-slate-700">{medicine.amount}</p>
        </div>
        <div className="rounded-[22px] bg-white/60 p-5">
          <h2 className="text-lg font-semibold text-slate-900">Why it is taken</h2>
          <p className="mt-3 text-sm leading-7 text-slate-700">{medicine.whyUse}</p>
        </div>
        <div className="rounded-[22px] border border-[#d8ccb1] bg-[#f6eadc] p-5">
          <h2 className="text-lg font-semibold text-slate-900">Warnings</h2>
          <p className="mt-3 text-sm leading-7 text-slate-700">{medicine.warning}</p>
        </div>
        <div className="rounded-[22px] border border-[#dde2cd] bg-[#eef2dd] p-5">
          <h2 className="text-lg font-semibold text-slate-900">Return / replacement policy</h2>
          <div className="mt-3 space-y-2">
            {returnReplacementPolicy.map((note) => (
              <p key={note} className="text-sm leading-6 text-slate-700">{note}</p>
            ))}
          </div>
        </div>
      </div>

      {alternatives.length > 0 ? (
        <div className="mt-8 rounded-[24px] border border-[#dde2cd] bg-white/60 p-5">
          <h2 className="text-xl font-semibold text-slate-900">Cheaper or equivalent alternatives</h2>
          <div className="mt-4 grid gap-3">
            {alternatives.map((alternative) => (
              <div key={alternative._id} className="rounded-[18px] border border-[#dde2cd] bg-white/60 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link className="font-semibold text-[#163832] underline" to={`/medicines/${alternative.slug}`}>
                      {alternative.name}
                    </Link>
                    <p className="mt-1 text-sm text-gray-600">{alternative.compositionMatch}</p>
                    <p className="text-sm text-gray-500">{alternative.brandType} option</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">Rs. {alternative.price}</p>
                    <p className={`text-sm ${alternative.priceDifference < 0 ? "text-emerald-700" : "text-amber-700"}`}>
                      {alternative.priceDifference < 0
                        ? `Save Rs. ${Math.abs(alternative.priceDifference)}`
                        : `Costs Rs. ${alternative.priceDifference} more`}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mt-8 rounded-[24px] border border-[#dde2cd] bg-white/60 p-5">
        <h2 className="text-xl font-semibold text-slate-900">Ratings & reviews</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {reviews.map((review) => (
            <div key={review.id} className="rounded-[20px] bg-white/60 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold text-slate-900">{review.author}</p>
                <span className="rounded-full bg-[#f6eadc] px-3 py-1 text-xs font-semibold text-[#7b7452]">
                  {review.rating.toFixed(1)} stars
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>

    <aside className="space-y-6">
      <div className="rounded-[30px] border border-[#dde2cd] bg-white/60 p-5 shadow-[0_18px_50px_rgba(58,64,38,0.08)]">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5f827c]">People also buy</p>
        <div className="mt-4 space-y-4">
          {peopleAlsoBuy.map((item) => (
            <Link key={item._id} to={`/medicines/${item.slug}`} className="flex gap-3 rounded-[20px] bg-white/60 p-3 transition hover:bg-white/75">
              <img src={getProductImage(item)} alt={item.name} className="h-20 w-20 rounded-2xl object-cover" />
              <div className="min-w-0">
                <p className="truncate font-semibold text-slate-900">{item.name}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#5f827c]">{item.category}</p>
                <p className="mt-2 text-sm font-bold text-[#163832]">Rs. {item.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="rounded-[30px] border border-[#dde2cd] bg-white/60 p-5 shadow-[0_18px_50px_rgba(58,64,38,0.08)]">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5f827c]">Source</p>
        {medicine.sourceUrl ? (
          <a className="mt-3 inline-block font-semibold text-[#163832] underline" href={medicine.sourceUrl} target="_blank" rel="noreferrer">
            {medicine.sourceName}
          </a>
        ) : (
          <p className="mt-3 text-sm text-slate-600">{medicine.sourceName}</p>
        )}
        <p className="mt-4 text-sm leading-6 text-slate-500">
          This page gives general guidance and should not replace advice from a doctor or pharmacist, especially for children, pregnancy, prescription medicines or existing health conditions.
        </p>
      </div>
    </aside>
  </div>
</div>
)
}

export default MedicineDetails

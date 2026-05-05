import React, { useMemo, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { deliveryOptions } from "../utils/orders"
import { emergencyPharmacies, getEmergencyEssentials, medicineCatalog } from "../data/medicineCatalog"
import { getProductImage } from "../utils/productImages"

function EmergencyMode({ startCheckout }) {
const [isActive, setIsActive] = useState(false)
const [locationStatus, setLocationStatus] = useState("Using your saved city")
const [coords, setCoords] = useState(null)
const navigate = useNavigate()

const fastestDelivery = deliveryOptions.emergency
const emergencyEssentials = useMemo(() => getEmergencyEssentials(medicineCatalog), [])

const nearbyPharmacies = useMemo(() => {
  if (!coords) {
    return emergencyPharmacies
  }

  return emergencyPharmacies
    .map((pharmacy, index) => ({
      ...pharmacy,
      distanceKm: Number((pharmacy.distanceKm + (coords.latitude % 1) * 0.6 + index * 0.15).toFixed(1))
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
}, [coords])

const activateEmergencyMode = () => {
  setIsActive(true)

  if (!navigator.geolocation) {
    setLocationStatus("Live location unavailable, showing nearby saved-city pharmacies")
    return
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      setCoords({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude
      })
      setLocationStatus("Night emergency mode active: nearest open pharmacies are now prioritised")
    },
    () => {
      setLocationStatus("Location permission denied, showing nearby saved-city pharmacies")
    },
    { enableHighAccuracy: true, timeout: 8000 }
  )
}

const handleEmergencyCheckout = () => {
  if (!emergencyEssentials.length) {
    return
  }

  startCheckout?.(emergencyEssentials.slice(0, 3).map((item) => ({ ...item, quantity: 1 })), "direct")
  navigate("/checkout")
}

return (
<section id="emergency-mode" className="max-w-7xl mx-auto px-4 py-10" data-reveal>
  <div className="relative overflow-hidden rounded-[32px] border border-[#183744] bg-[linear-gradient(135deg,#09141c_0%,#112531_45%,#1d4153_100%)] p-6 text-white shadow-[0_30px_70px_rgba(9,20,28,0.35)]">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(77,161,176,0.22),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(244,126,87,0.16),transparent_22%)]" />

    <div className="relative flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#8bc2cf]">Night Emergency Mode</p>
        <h2 className="mt-2 text-3xl font-extrabold">Need medicine right now?</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-200">
          One tap switches to an urgent-order view with dark emergency styling, nearest open pharmacies, fastest ETA and a shelf of top after-hours essentials.
        </p>
      </div>

      <button
        className={`accent-action rounded-full px-5 py-3 font-semibold shadow-lg transition ${isActive ? "bg-[#8eb69b] text-[#051f20]" : "bg-[linear-gradient(135deg,#edf2dd_0%,#dfe9c9_100%)] text-[#163832]"}`}
        onClick={activateEmergencyMode}
      >
        {isActive ? "Emergency Mode Active" : "Activate Emergency Mode"}
      </button>
    </div>

    {isActive ? (
    <div className="relative mt-6 grid gap-5 xl:grid-cols-[0.82fr_1.18fr]">
      <div className="space-y-4">
        <div className="rounded-[24px] border border-[#8eb69b]/20 bg-[linear-gradient(135deg,rgba(11,43,38,0.46)_0%,rgba(22,56,50,0.34)_100%)] p-5 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8bc2cf]">Fastest dispatch</p>
          <h3 className="mt-3 text-2xl font-extrabold">{fastestDelivery.label}</h3>
          <p className="mt-2 text-sm text-slate-200">ETA {fastestDelivery.eta}</p>
          <p className="mt-1 text-sm text-slate-200">Delivery charge Rs. {fastestDelivery.charge}</p>
          <p className="mt-4 rounded-2xl border border-[#305366] bg-[#122734] p-3 text-sm text-slate-100">{locationStatus}</p>
          <button
            className="accent-action mt-4 w-full rounded-2xl bg-[linear-gradient(135deg,#8eb69b_0%,#dfe9c9_100%)] px-4 py-3 font-semibold text-[#051f20]"
            onClick={handleEmergencyCheckout}
          >
            Order Emergency Kit Now
          </button>
        </div>

        <div className="rounded-[24px] border border-white/10 bg-[#0d1d28] p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8bc2cf]">Return & replacement</p>
              <h3 className="mt-2 text-xl font-bold">Protected urgent orders</h3>
            </div>
            <span className="rounded-full bg-[#17313b] px-3 py-1 text-xs font-semibold text-[#b8dbe4]">Policy</span>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Damaged, leaked or incorrect urgent deliveries can be reported within 48 hours. Prescription and sealed hygiene products are covered for fulfilment errors and transit damage.
          </p>
          <Link to="/orders" className="mt-4 inline-block text-sm font-semibold text-[#8bc2cf] underline">
            View current orders
          </Link>
        </div>
      </div>

      <div className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-3">
              {nearbyPharmacies.map((pharmacy) => (
                <div key={pharmacy.id} className="rounded-[24px] border border-[#2f5348] bg-[linear-gradient(135deg,rgba(237,242,221,0.94)_0%,rgba(247,241,227,0.92)_100%)] p-5 text-slate-900 shadow-lg">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold">{pharmacy.name}</h3>
                      <p className="text-sm text-slate-500">{pharmacy.area}</p>
                    </div>
                    <span className="rounded-full bg-[#dfe9c9] px-3 py-1 text-xs font-semibold text-[#163832]">
                      24/7
                    </span>
                  </div>

                  <p className="mt-4 text-sm">Distance {pharmacy.distanceKm} km</p>
                  <p className="text-sm">Delivery ETA {pharmacy.etaMins} mins</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {pharmacy.services.map((service) => (
                      <span key={service} className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600">
                        {service}
                      </span>
                    ))}
                  </div>

                  <a
                    className="mt-4 inline-block text-sm font-semibold text-[#163832] underline"
                    href={`https://www.google.com/maps?q=${encodeURIComponent(pharmacy.mapQuery)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open in Maps
                  </a>
                </div>
              ))}
            </div>

            <div className="rounded-[26px] border border-white/10 bg-[#0d1d28] p-5">
              <div className="mb-4 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8bc2cf]">Emergency essentials</p>
                  <h3 className="mt-2 text-2xl font-extrabold text-white">Top after-hours picks</h3>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#d1edf2]">
                  One-tap urgent order
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">
                {emergencyEssentials.map((medicine) => (
                  <Link key={medicine._id} to={`/medicines/${medicine.slug}`} className="rounded-[22px] border border-[#2f5348] bg-[linear-gradient(135deg,rgba(237,242,221,0.94)_0%,rgba(247,241,227,0.92)_100%)] p-3 text-slate-900 transition hover:-translate-y-1">
                    <img src={getProductImage(medicine)} alt={medicine.name} className="h-24 w-full rounded-2xl object-cover" />
                    <p className="mt-3 text-sm font-bold leading-5">{medicine.name}</p>
                    <p className="mt-1 text-xs text-slate-500">{medicine.category}</p>
                    <p className="mt-2 text-sm font-semibold text-[#163832]">Rs. {medicine.price}</p>
                  </Link>
                ))}
              </div>
            </div>
      </div>
    </div>
    ) : (
    <div className="relative mt-6 rounded-[26px] border border-dashed border-white/20 bg-white/5 px-8 py-10 text-center">
      <p className="text-lg font-semibold text-white">Night Emergency Mode is on standby.</p>
      <p className="mt-2 text-sm text-slate-300">
        Activate it to prioritise open pharmacies, shortest ETA and urgent household essentials.
      </p>
      <div className="mt-6 inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#d5eef3]">
        Ready when you need urgent medicine delivery
      </div>
    </div>
    )}
  </div>
</section>
)
}

export default EmergencyMode

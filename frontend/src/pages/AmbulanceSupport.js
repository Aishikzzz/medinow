import React, { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { FaAmbulance, FaMapMarkerAlt, FaUserNurse, FaWind } from "react-icons/fa"
import { ambulanceCatalog } from "../data/ambulanceData"

function AmbulanceSupport({ startAmbulanceBooking }) {
const [searchArea, setSearchArea] = useState("")
const navigate = useNavigate()

const availableAmbulances = useMemo(() => {
  const trimmedSearch = searchArea.trim().toLowerCase()

  if (!trimmedSearch) {
    return ambulanceCatalog
  }

  return ambulanceCatalog.filter((ambulance) =>
    `${ambulance.name} ${ambulance.area} ${ambulance.type}`
      .toLowerCase()
      .includes(trimmedSearch)
  )
}, [searchArea])

const handleSelectAmbulance = (ambulance) => {
  startAmbulanceBooking?.(ambulance)
  navigate(`/ambulance/book/${ambulance.id}`)
}

return (
<div className="max-w-7xl mx-auto px-4 py-10">
  <section className="relative overflow-hidden rounded-[32px] border border-[#29443a] bg-[linear-gradient(135deg,#051f20_0%,#0b2b26_38%,#163832_72%,#235347_100%)] px-6 py-8 text-white shadow-[0_20px_44px_rgba(5,31,32,0.18)]">
    <div className="absolute inset-x-0 top-0 h-1.5 bg-[linear-gradient(90deg,#8eb69b_0%,#dfe9c9_100%)]" />
    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#dfe9c9]">Ambulance Support</p>
    <h1 className="mt-3 text-4xl font-extrabold text-white">24/7 Ambulance Availability & Booking</h1>
    <p className="mt-3 max-w-3xl text-sm leading-7 text-[#e6ecd8]">
      Find available ambulances based on time and location, choose the right emergency vehicle, and continue to booking, payment and live tracking in a dedicated flow.
    </p>

    <div className="mt-6 grid gap-4 md:grid-cols-4">
        <div className="rounded-[22px] bg-white/10 p-4 backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[0.18em] text-[#dfe9c9]">Emergency Care</p>
          <p className="mt-2 font-bold text-white">Immediate support routing</p>
      </div>
        <div className="rounded-[22px] bg-white/10 p-4 backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[0.18em] text-[#dfe9c9]">Live Tracking</p>
          <p className="mt-2 font-bold text-white">Driver and route updates</p>
      </div>
        <div className="rounded-[22px] bg-white/10 p-4 backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[0.18em] text-[#dfe9c9]">Payments</p>
          <p className="mt-2 font-bold text-white">Online and cash on delivery</p>
      </div>
        <div className="rounded-[22px] bg-white/10 p-4 backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[0.18em] text-[#dfe9c9]">Availability</p>
          <p className="mt-2 font-bold text-white">Visible by area and ETA</p>
      </div>
    </div>
  </section>

  <section className="mt-8 rounded-[30px] border border-[#dde2cd] bg-[linear-gradient(135deg,rgba(237,242,221,0.94)_0%,rgba(247,241,227,0.92)_100%)] p-6 shadow-[0_18px_40px_rgba(58,64,38,0.08)]">
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#667342]">Find Availability</p>
        <h2 className="mt-2 text-3xl font-extrabold text-slate-900">Available ambulances near you</h2>
      </div>
      <input
        type="text"
        value={searchArea}
        onChange={(e) => setSearchArea(e.target.value)}
        placeholder="Search by area or city, for example Kolkata"
        className="w-full rounded-2xl border border-[#dde2cd] bg-[linear-gradient(135deg,#f7f1e3_0%,#eef2dd_100%)] px-4 py-3 outline-none lg:max-w-md"
      />
    </div>

    <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {availableAmbulances.length > 0 ? availableAmbulances.map((ambulance) => (
        <article key={ambulance.id} className="rounded-[26px] border border-[#dde2cd] bg-[linear-gradient(135deg,#f7f1e3_0%,#eef2dd_58%,#f4eddf_100%)] p-5 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="rounded-2xl bg-[linear-gradient(135deg,#051f20_0%,#235347_100%)] p-3 text-white shadow-lg">
              <FaAmbulance size={22} />
            </div>
            <span className="rounded-full bg-[#eef2dd] px-3 py-1 text-xs font-semibold text-[#163832]">{ambulance.availability}</span>
          </div>

          <h3 className="mt-4 text-lg font-extrabold text-slate-900">{ambulance.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{ambulance.type}</p>

          <div className="mt-4 space-y-2 text-sm text-slate-600">
            <p className="flex items-center gap-2"><FaMapMarkerAlt className="text-[#667342]" /> {ambulance.area}</p>
            <p className="flex items-center gap-2"><FaUserNurse className="text-[#667342]" /> {ambulance.crew}</p>
            <p className="flex items-center gap-2"><FaWind className="text-[#667342]" /> {ambulance.oxygenSupport ? "Oxygen support onboard" : "Standard patient transfer support"}</p>
          </div>

          <div className="mt-5 rounded-[18px] bg-white/90 p-4 shadow-sm">
            <div className="flex justify-between text-sm text-slate-600"><span>ETA</span><span>{ambulance.etaMins} mins</span></div>
            <div className="mt-2 flex justify-between font-semibold text-slate-900"><span>Starting fare</span><span>Rs. {ambulance.price}</span></div>
          </div>

          <button
            className="mt-5 w-full rounded-2xl bg-[linear-gradient(135deg,#163832_0%,#235347_100%)] px-4 py-3 font-semibold text-white shadow-lg shadow-[#163832]/20"
            onClick={() => handleSelectAmbulance(ambulance)}
          >
            Select & Continue
          </button>
        </article>
      )) : (
        <div className="rounded-[24px] border border-[#d6e1dc] bg-[linear-gradient(135deg,#f2fbf8_0%,#ffffff_100%)] p-6 shadow-sm md:col-span-2 xl:col-span-4">
          <p className="font-semibold text-slate-900">No ambulances found for that search.</p>
          <p className="mt-2 text-sm text-slate-600">Try searching `Kolkata`, `Park Street`, `Salt Lake`, `Ballygunge`, or `New Town`.</p>
        </div>
      )}
    </div>
  </section>
</div>
)
}

export default AmbulanceSupport

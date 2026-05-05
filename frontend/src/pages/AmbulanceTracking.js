import React from "react"
import { Link, useParams } from "react-router-dom"
import { FaMapMarkerAlt, FaPhoneAlt, FaUserShield } from "react-icons/fa"
import { getAmbulanceStatusSteps } from "../data/ambulanceData"

function AmbulanceTracking({ findAmbulanceBookingById }) {
const { bookingId } = useParams()
const booking = findAmbulanceBookingById?.(bookingId)

if (!booking) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <p className="mb-4">Ambulance booking not found.</p>
      <Link className="font-semibold text-[#667342]" to="/ambulance">Go to ambulance support</Link>
    </div>
  )
}

const steps = getAmbulanceStatusSteps(booking.createdAt)

return (
<div className="max-w-6xl mx-auto px-4 py-10">
  <section className="rounded-[30px] border border-[#dde2cd] bg-[linear-gradient(135deg,#f7f1e3_0%,#eef2dd_56%,#f4eddf_100%)] p-6 shadow-[0_18px_40px_rgba(58,64,38,0.08)]">
    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#667342]">Ambulance Tracking</p>
    <h1 className="mt-2 text-3xl font-extrabold text-slate-900">Live ambulance support in progress</h1>
    <p className="mt-2 text-sm leading-7 text-slate-600">Track dispatch progress, driver contact and route details in one place.</p>

    <div className="mt-6 grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
      <div className="space-y-4">
        <div className="rounded-[24px] bg-white/70 p-5 shadow-sm">
          <p className="font-semibold text-slate-900">{booking.ambulance.name}</p>
          <p className="mt-1 text-sm text-slate-500">{booking.ambulance.type}</p>
          <div className="mt-4 space-y-2 text-sm text-slate-600">
            <p className="flex items-center gap-2"><FaMapMarkerAlt className="text-[#667342]" /> Pickup: {booking.customer.pickupLocation}</p>
            <p className="flex items-center gap-2"><FaMapMarkerAlt className="text-[#667342]" /> Hospital: {booking.customer.destinationHospital}</p>
            <p className="flex items-center gap-2"><FaPhoneAlt className="text-[#667342]" /> Driver: {booking.driver.phone}</p>
            <p className="flex items-center gap-2"><FaUserShield className="text-[#667342]" /> Crew: {booking.ambulance.crew}</p>
          </div>
        </div>

        <div className="rounded-[24px] bg-[#102733] p-5 text-white shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8bc2cf]">Payment</p>
          <p className="mt-2 font-bold">{booking.paymentStatus}</p>
          <p className="mt-2 text-sm text-slate-200">Tracking ID: {booking.trackingId}</p>
        </div>
      </div>

      <div className="rounded-[24px] bg-white/70 p-5 shadow-sm">
        <h2 className="text-xl font-extrabold text-slate-900">Booking timeline</h2>
        <div className="mt-5 space-y-4">
          {steps.map((step) => (
            <div key={step.label} className={`rounded-[20px] border p-4 ${step.done ? "border-[#bfe5dd] bg-[#eefaf6]" : "border-[#d6e1dc] bg-[#f8fbfa]"}`}>
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold text-slate-900">{step.label}</p>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${step.done ? "bg-[#dff4ec] text-[#26856d]" : "bg-[#edf3f1] text-slate-500"}`}>
                  {step.done ? "Done" : "Pending"}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{step.time}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
</div>
)
}

export default AmbulanceTracking

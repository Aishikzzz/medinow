import React, { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { findAmbulanceById } from "../data/ambulanceData"

function AmbulanceBooking({ ambulanceDraft, saveAmbulanceBookingDetails }) {
const { ambulanceId } = useParams()
const navigate = useNavigate()
const selectedAmbulance = ambulanceDraft?.ambulance || findAmbulanceById(ambulanceId)
const [bookingForm, setBookingForm] = useState({
  patientName: "",
  contactNumber: "",
  pickupLocation: "",
  destinationHospital: "",
  emergencyNotes: "",
  paymentMethod: "cod"
})

useEffect(() => {
  if (ambulanceDraft?.customer) {
    setBookingForm((current) => ({
      ...current,
      ...ambulanceDraft.customer,
      paymentMethod: ambulanceDraft.paymentMethod || current.paymentMethod
    }))
  }
}, [ambulanceDraft])

if (!selectedAmbulance) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <p className="mb-4">No ambulance selected yet.</p>
      <Link className="font-semibold text-[#667342]" to="/ambulance">Go to ambulance support</Link>
    </div>
  )
}

const handleContinue = () => {
  if (!bookingForm.patientName || !bookingForm.contactNumber || !bookingForm.pickupLocation || !bookingForm.destinationHospital) {
    return
  }

  saveAmbulanceBookingDetails?.({
    customer: bookingForm,
    paymentMethod: bookingForm.paymentMethod
  })

  if (bookingForm.paymentMethod === "online") {
    navigate("/ambulance/payment")
    return
  }

  navigate("/ambulance/payment")
}

return (
<div className="max-w-6xl mx-auto px-4 py-10">
  <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
    <section className="rounded-[30px] border border-[#dde2cd] bg-[linear-gradient(135deg,#f7f1e3_0%,#eef2dd_58%,#f4eddf_100%)] p-6 shadow-[0_18px_40px_rgba(58,64,38,0.08)]">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#667342]">Ambulance Booking</p>
      <h1 className="mt-2 text-3xl font-extrabold text-slate-900">Enter pickup, destination and patient details</h1>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <input className="rounded-2xl border border-[#dde2cd] bg-white/70 p-3" placeholder="Patient name" value={bookingForm.patientName} onChange={(e) => setBookingForm({ ...bookingForm, patientName: e.target.value })} />
        <input className="rounded-2xl border border-[#dde2cd] bg-white/70 p-3" placeholder="Contact number" value={bookingForm.contactNumber} onChange={(e) => setBookingForm({ ...bookingForm, contactNumber: e.target.value })} />
        <input className="rounded-2xl border border-[#dde2cd] bg-white/70 p-3 md:col-span-2" placeholder="Pickup location" value={bookingForm.pickupLocation} onChange={(e) => setBookingForm({ ...bookingForm, pickupLocation: e.target.value })} />
        <input className="rounded-2xl border border-[#dde2cd] bg-white/70 p-3 md:col-span-2" placeholder="Destination hospital" value={bookingForm.destinationHospital} onChange={(e) => setBookingForm({ ...bookingForm, destinationHospital: e.target.value })} />
        <textarea className="rounded-2xl border border-[#dde2cd] bg-white/70 p-3 md:col-span-2" rows="4" placeholder="Emergency notes or patient condition" value={bookingForm.emergencyNotes} onChange={(e) => setBookingForm({ ...bookingForm, emergencyNotes: e.target.value })} />
      </div>

      <div className="mt-6 rounded-[24px] bg-white/65 p-5 shadow-sm backdrop-blur-xl">
        <h3 className="font-extrabold text-slate-900">Payment option</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <label className="rounded-2xl border border-[#dde2cd] bg-[#eef2dd] p-4">
            <input type="radio" name="ambulance-payment" className="mr-3" checked={bookingForm.paymentMethod === "online"} onChange={() => setBookingForm({ ...bookingForm, paymentMethod: "online" })} />
            <span className="font-semibold">Online Payment</span>
            <span className="mt-1 block text-sm text-slate-500">Proceed to UPI / card confirmation</span>
          </label>
          <label className="rounded-2xl border border-[#d8ccb1] bg-[#f6eadc] p-4">
            <input type="radio" name="ambulance-payment" className="mr-3" checked={bookingForm.paymentMethod === "cod"} onChange={() => setBookingForm({ ...bookingForm, paymentMethod: "cod" })} />
            <span className="font-semibold">Cash on Delivery</span>
            <span className="mt-1 block text-sm text-slate-500">Pay when the ambulance arrives</span>
          </label>
        </div>
      </div>

      <button className="mt-6 rounded-2xl bg-[linear-gradient(135deg,#163832_0%,#235347_100%)] px-6 py-3 font-semibold text-white shadow-lg shadow-[#163832]/20 disabled:cursor-not-allowed disabled:opacity-50" onClick={handleContinue} disabled={!bookingForm.patientName || !bookingForm.contactNumber || !bookingForm.pickupLocation || !bookingForm.destinationHospital}>
        Continue to Final Confirmation
      </button>
    </section>

    <aside className="rounded-[30px] border border-[#dde2cd] bg-[linear-gradient(135deg,rgba(237,242,221,0.94)_0%,rgba(247,241,227,0.92)_100%)] p-6 shadow-[0_18px_40px_rgba(58,64,38,0.08)]">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#667342]">Selected Ambulance</p>
      <h2 className="mt-2 text-2xl font-extrabold text-slate-900">{selectedAmbulance.name}</h2>
      <p className="mt-1 text-slate-500">{selectedAmbulance.type}</p>
      <div className="mt-5 space-y-3 text-sm text-slate-600">
        <div className="rounded-[18px] bg-[#f6fbfa] p-4">Area: {selectedAmbulance.area}</div>
        <div className="rounded-[18px] bg-[#f6fbfa] p-4">Estimated arrival: {selectedAmbulance.etaMins} mins</div>
        <div className="rounded-[18px] bg-[#f6fbfa] p-4">Crew: {selectedAmbulance.crew}</div>
        <div className="rounded-[18px] bg-[#fff8f2] p-4 font-semibold text-slate-900">Starting fare Rs. {selectedAmbulance.price}</div>
      </div>
    </aside>
  </div>
</div>
)
}

export default AmbulanceBooking

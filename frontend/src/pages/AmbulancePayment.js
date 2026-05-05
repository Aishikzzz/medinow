import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

function AmbulancePayment({ ambulanceDraft, finalizeAmbulanceBooking }) {
const navigate = useNavigate()
const [paymentChoice, setPaymentChoice] = useState("upi")
const [upiId, setUpiId] = useState("")
const [cardNumber, setCardNumber] = useState("")

if (!ambulanceDraft?.ambulance || !ambulanceDraft?.customer) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <p className="mb-4">Ambulance booking details are incomplete.</p>
      <Link className="font-semibold text-[#667342]" to="/ambulance">Go to ambulance support</Link>
    </div>
  )
}

const handleConfirm = () => {
  if (ambulanceDraft.paymentMethod === "online" && paymentChoice === "upi" && !upiId.trim()) {
    return
  }

  if (ambulanceDraft.paymentMethod === "online" && paymentChoice === "card" && !cardNumber.trim()) {
    return
  }

  const booking = finalizeAmbulanceBooking?.({
    paymentMethod: ambulanceDraft.paymentMethod,
    paymentStatus: ambulanceDraft.paymentMethod === "cod"
      ? "Cash on delivery selected"
      : paymentChoice === "upi"
        ? `Paid online via UPI (${upiId || "UPI"})`
        : "Paid online via Card",
    paymentMeta: paymentChoice === "upi" ? upiId : cardNumber
  })

  if (booking) {
    navigate(`/ambulance/track/${booking.id}`)
  }
}

return (
<div className="max-w-5xl mx-auto px-4 py-10">
  <section className="rounded-[30px] border border-[#dde2cd] bg-[linear-gradient(135deg,#f7f1e3_0%,#eef2dd_58%,#f4eddf_100%)] p-6 shadow-[0_18px_40px_rgba(58,64,38,0.08)]">
    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#667342]">Ambulance Payment</p>
    <h1 className="mt-2 text-3xl font-extrabold text-slate-900">Confirm payment for ambulance booking</h1>

    <div className="mt-6 rounded-[24px] bg-white/70 p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-slate-900">{ambulanceDraft.ambulance.name}</p>
          <p className="text-sm text-slate-500">{ambulanceDraft.ambulance.type}</p>
        </div>
        <p className="text-xl font-extrabold text-slate-900">Rs. {ambulanceDraft.ambulance.price}</p>
      </div>
    </div>

    {ambulanceDraft.paymentMethod === "online" ? (
      <div className="mt-6 grid gap-4">
        <div className="grid gap-3 md:grid-cols-2">
          <label className="rounded-2xl border border-[#dde2cd] bg-white/70 p-4">
            <input type="radio" name="online-mode" className="mr-3" checked={paymentChoice === "upi"} onChange={() => setPaymentChoice("upi")} />
            <span className="font-semibold">UPI</span>
          </label>
          <label className="rounded-2xl border border-[#d8ccb1] bg-white/70 p-4">
            <input type="radio" name="online-mode" className="mr-3" checked={paymentChoice === "card"} onChange={() => setPaymentChoice("card")} />
            <span className="font-semibold">Card</span>
          </label>
        </div>

        {paymentChoice === "upi" ? (
          <input className="rounded-2xl border border-[#dde2cd] bg-white/70 p-3" placeholder="Enter UPI ID" value={upiId} onChange={(e) => setUpiId(e.target.value)} />
        ) : (
          <input className="rounded-2xl border border-[#dde2cd] bg-white/70 p-3" placeholder="Enter card number" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} />
        )}
      </div>
    ) : (
      <div className="mt-6 rounded-[24px] bg-[#f6eadc] p-5 text-sm text-slate-700">
        Cash on delivery selected. Payment can be completed when the ambulance arrives.
      </div>
    )}

    <button
      className="mt-6 rounded-2xl bg-[linear-gradient(135deg,#163832_0%,#235347_100%)] px-6 py-3 font-semibold text-white shadow-lg shadow-[#163832]/20 disabled:cursor-not-allowed disabled:opacity-50"
      onClick={handleConfirm}
      disabled={
        ambulanceDraft.paymentMethod === "online"
          ? paymentChoice === "upi"
            ? !upiId.trim()
            : !cardNumber.trim()
          : false
      }
    >
      Confirm Ambulance Booking
    </button>
  </section>
</div>
)
}

export default AmbulancePayment

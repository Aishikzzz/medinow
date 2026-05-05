import React, { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { getCurrentOrderStatus, getOrderStatusSteps, getOrderTimelineNotifications } from "../utils/orders"

function TrackOrder({ findOrderById }) {
const { orderId } = useParams()
const [, setClock] = useState(Date.now())
const order = findOrderById(orderId)

useEffect(() => {
  const timerId = window.setInterval(() => {
    setClock(Date.now())
  }, 30000)

  return () => window.clearInterval(timerId)
}, [])

const steps = order ? getOrderStatusSteps(order.createdAt) : []
const notifications = order ? getOrderTimelineNotifications(order.createdAt) : []

if (!order) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <p className="mb-4">Order not found.</p>
      <Link className="text-primary font-semibold" to="/orders">Back to orders</Link>
    </div>
  )
}

const currentStatus = getCurrentOrderStatus(order.createdAt)

return (
<div className="max-w-6xl mx-auto px-4 py-10">
<div className="flex flex-wrap items-center justify-between gap-4 mb-6">
  <div>
    <p className="text-sm text-gray-500">Tracking ID {order.trackingId}</p>
    <h2 className="text-3xl font-bold text-primary">Track Delivery</h2>
  </div>
  <Link className="accent-action rounded-full border border-[#8eb69b] bg-[linear-gradient(135deg,#edf2dd_0%,#dfe9c9_100%)] px-4 py-2 text-[#163832] font-semibold shadow-sm" to="/orders">Back to orders</Link>
</div>

<div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-8">
  <div className="space-y-6">
    <div className="rounded-xl border border-[#dde2cd] bg-[linear-gradient(135deg,rgba(237,242,221,0.94)_0%,rgba(247,241,227,0.92)_100%)] shadow p-6">
      <h3 className="text-xl font-semibold">Delivery Status</h3>
      <p className="text-lg mt-2">{currentStatus}</p>
      <p className="text-sm text-gray-600 mt-1">Estimated arrival {order.eta}</p>

      <div className="mt-6 space-y-4">
        {steps.map((step) => (
          <div key={step.label} className="flex items-start gap-3">
            <div className={`mt-1 h-3 w-3 rounded-full ${step.done ? "bg-[#8eb69b]" : "bg-[#c9cfb8]"}`}/>
            <div>
              <p className="font-semibold">{step.label}</p>
              <p className="text-sm text-gray-600">{step.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="rounded-xl border border-[#dde2cd] bg-[linear-gradient(135deg,rgba(237,242,221,0.94)_0%,rgba(247,241,227,0.92)_100%)] shadow p-6">
      <h3 className="text-xl font-semibold">Rider Details</h3>
      <p className="mt-3 font-semibold">{order.rider.name}</p>
      <p className="text-sm text-gray-600">{order.rider.phone}</p>
      <p className="text-sm text-gray-600 mt-3">Your package is sealed, labeled and packed for doorstep handoff.</p>
    </div>

    <div className="rounded-xl border border-[#dde2cd] bg-[linear-gradient(135deg,rgba(237,242,221,0.94)_0%,rgba(247,241,227,0.92)_100%)] shadow p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl font-semibold">Timeline Notifications</h3>
        <span className="rounded-full bg-[#dcead9] px-3 py-1 text-xs font-bold text-[#355749]">LIVE</span>
      </div>
      <div className="mt-4 space-y-3">
        {notifications.map((note) => (
          <div key={note.id} className="rounded-[18px] bg-white/60 p-4">
            <p className="font-semibold text-[#163832]">{note.title}</p>
            <p className="mt-1 text-sm text-[#5a7d6f]">{note.message}</p>
          </div>
        ))}
      </div>
    </div>

    <div className="rounded-xl border border-[#dde2cd] bg-[linear-gradient(135deg,rgba(237,242,221,0.94)_0%,rgba(247,241,227,0.92)_100%)] shadow p-6">
      <h3 className="text-xl font-semibold">Packaging</h3>
      <ul className="mt-3 text-sm text-gray-600 space-y-2">
        {order.packagingNotes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
      <div className="mt-4 rounded-[16px] bg-white/65 p-4">
        <p className="font-semibold text-[#163832]">Return policy</p>
        <p className="mt-2 text-sm text-[#5a7d6f]">If the order is damaged, leaking, or incorrect, a replacement request can be raised within 48 hours.</p>
      </div>
    </div>
  </div>

  <div className="rounded-xl border border-[#2f5348] bg-[linear-gradient(180deg,rgba(11,43,38,0.90)_0%,rgba(22,56,50,0.88)_100%)] p-4 text-white shadow-xl">
    <h3 className="text-xl font-semibold px-2 pt-2">Delivery Map</h3>
    <p className="px-2 pb-3 text-sm text-[#dfe9c9]">Map view is centered around your delivery city and pharmacy route.</p>
    <iframe
      title="Delivery map"
      className="w-full h-[520px] rounded-lg"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      src={`https://www.google.com/maps?q=${order.mapQuery}&output=embed`}
    />
  </div>
</div>
</div>
)
}

export default TrackOrder

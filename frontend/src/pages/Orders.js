import React from "react"
import { Link } from "react-router-dom"
import { getCurrentOrderStatus, getOrderTimelineNotifications, getOrderStatusSteps } from "../utils/orders"

function Orders({ orders, currentUser }) {
return (
<div className="max-w-6xl mx-auto px-4 py-10">
<div className="flex items-center justify-between mb-6">
  <h2 className="text-3xl font-bold text-primary">Your Orders</h2>
  <div className="flex gap-4">
    {currentUser ? <Link className="text-primary font-semibold" to="/account">My Account</Link> : null}
    <Link className="text-primary font-semibold" to="/medicines">Continue shopping</Link>
  </div>
</div>

{!currentUser ? (
  <div className="rounded-xl border border-[#2f5348] bg-[linear-gradient(135deg,rgba(11,43,38,0.88)_0%,rgba(22,56,50,0.84)_100%)] text-white shadow p-6">
    <p>Please log in to see your order history.</p>
    <Link className="inline-block mt-4 font-semibold text-[#dfe9c9]" to="/login">Go to login</Link>
  </div>
) : orders.length === 0 ? (
  <div className="rounded-xl border border-[#2f5348] bg-[linear-gradient(135deg,rgba(11,43,38,0.88)_0%,rgba(22,56,50,0.84)_100%)] text-white shadow p-6">
    <p>No orders placed yet.</p>
  </div>
) : (
  <div className="space-y-5">
    {orders.map((order) => (
      <div key={order.id} className="rounded-xl border border-[#2f5348] bg-[linear-gradient(135deg,rgba(237,242,221,0.94)_0%,rgba(247,241,227,0.92)_100%)] shadow p-6">
        {(() => {
          const currentStatus = getCurrentOrderStatus(order.createdAt)
          const timelineNotifications = getOrderTimelineNotifications(order.createdAt)
          const statusSteps = getOrderStatusSteps(order.createdAt)

          return (
        <>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm text-gray-500">Order ID {order.id}</p>
              <h3 className="mt-1 text-xl font-semibold">{currentStatus}</h3>
              <p className="mt-2 text-sm text-gray-600">{order.customer.fullAddress}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold">Rs. {order.totalAmount}</p>
              <p className="text-sm text-gray-500">{order.paymentStatus}</p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-4">
            {statusSteps.map((step) => (
              <div key={step.label} className={`rounded-[18px] border px-4 py-3 ${step.done ? "border-[#8eb69b] bg-[#eef5ea]" : "border-[#d8dfd1] bg-white/55"}`}>
                <p className="text-xs uppercase tracking-[0.18em] text-[#6a907f]">{step.label}</p>
                <p className="mt-2 text-sm font-semibold text-[#234438]">{step.time}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-[20px] border border-[#d8e2d7] bg-white/60 p-4">
            <div className="flex items-center justify-between gap-3">
              <h4 className="font-semibold text-[#163832]">Order timeline notifications</h4>
              <span className="rounded-full bg-[#dcead9] px-3 py-1 text-xs font-bold text-[#355749]">LIVE</span>
            </div>
            <div className="mt-3 space-y-3">
              {timelineNotifications.map((note) => (
                <div key={note.id} className="rounded-[16px] bg-[#f6faf4] px-4 py-3">
                  <p className="font-semibold text-[#234438]">{note.title}</p>
                  <p className="mt-1 text-sm text-[#5a7d6f]">{note.message}</p>
                </div>
              ))}
            </div>
          </div>
        </>
          )
        })()}

        <div className="mt-4 grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold mb-2">Items</h4>
            <div className="space-y-2">
              {order.items.map((item) => (
                <div key={`${order.id}-${item._id}`} className="flex justify-between text-sm">
                  <span>{item.name} x {item.quantity}</span>
                  <span>Rs. {item.price * item.quantity}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Packaging & delivery</h4>
            <p className="text-sm text-gray-600">ETA: {order.eta}</p>
            <ul className="mt-2 text-sm text-gray-600 space-y-1">
              {order.packagingNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link className="bg-[#163832] text-white px-4 py-2 rounded font-semibold" to={`/orders/${order.id}/track`}>
            Track Delivery
          </Link>
          <span className="bg-[#eef2dd] px-4 py-2 rounded text-sm">Tracking ID {order.trackingId}</span>
          <span className="bg-white/70 px-4 py-2 rounded text-sm text-[#355749]">Return or replacement report: within 48 hrs for damaged / incorrect orders</span>
        </div>
      </div>
    ))}
  </div>
)}
</div>
)
}

export default Orders

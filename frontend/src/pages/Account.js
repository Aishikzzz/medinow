import React, { useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"

function Account({ currentUser, orders, wishlistItems, logoutUser }) {
const navigate = useNavigate()

useEffect(() => {
  if (!currentUser) {
    navigate("/login")
  }
}, [currentUser, navigate])

if (!currentUser) {
  return null
}

return (
<div className="max-w-6xl mx-auto px-4 py-10">
<div className="flex flex-wrap items-start justify-between gap-4 mb-8">
  <div>
    <p className="text-sm text-gray-500">My Account</p>
    <h2 className="text-3xl font-bold text-primary">{currentUser.name}</h2>
    <p className="text-gray-600 mt-2">{currentUser.email}</p>
  </div>
  <button className="rounded border border-[#8eb69b] bg-[linear-gradient(135deg,#edf2dd_0%,#dfe9c9_100%)] px-4 py-2 text-[#163832]" onClick={() => { logoutUser?.(); navigate("/") }}>
    Logout
  </button>
</div>

<div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-6">
  <div className="rounded-xl border border-[#2f5348] bg-[linear-gradient(135deg,rgba(11,43,38,0.90)_0%,rgba(22,56,50,0.86)_100%)] p-6 text-white shadow-xl">
    <h3 className="text-xl font-semibold mb-4">Account Shortcuts</h3>
    <div className="space-y-3">
      <Link className="block rounded-lg bg-white/10 p-4 font-semibold text-[#eef2dd]" to="/orders">View Order History</Link>
      <Link className="block rounded-lg bg-white/10 p-4 font-semibold text-[#eef2dd]" to="/cart">Open Cart</Link>
      <Link className="block rounded-lg bg-white/10 p-4 font-semibold text-[#eef2dd]" to="/wishlist">Open Wishlist</Link>
      <Link className="block rounded-lg bg-white/10 p-4 font-semibold text-[#eef2dd]" to="/medicines">Browse Medicines</Link>
    </div>
  </div>

  <div className="rounded-xl border border-[#dde2cd] bg-[linear-gradient(135deg,rgba(237,242,221,0.94)_0%,rgba(247,241,227,0.92)_100%)] p-6 shadow-xl">
    <h3 className="text-xl font-semibold mb-4">Recent Orders</h3>
    <p className="mb-4 text-sm text-[#5a7d6f]">Saved wishlist items: {wishlistItems.length}</p>

    {orders.length === 0 ? (
      <p className="text-gray-600">You have not placed any orders yet.</p>
    ) : (
      <div className="space-y-4">
        {orders.slice(0, 3).map((order) => (
          <div key={order.id} className="rounded-lg border border-[#d8ccb1] bg-white/60 p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold">{order.id}</p>
                <p className="text-sm text-gray-500">{order.items.length} item(s)</p>
              </div>
              <p className="font-semibold">Rs. {order.totalAmount}</p>
            </div>
            <div className="mt-3 flex flex-wrap gap-3">
              <Link className="text-primary font-semibold underline" to={`/orders/${order.id}/track`}>Track</Link>
              <Link className="text-primary font-semibold underline" to="/orders">Full history</Link>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
</div>
</div>
)
}

export default Account

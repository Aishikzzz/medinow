import React from "react"
import { Link, useNavigate } from "react-router-dom"
import { calculateOfferSummary } from "../utils/orders"

function Cart({ cartItems, updateCartItemQuantity, startCheckout, isFirstOrder }) {
const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)
const offerSummary = calculateOfferSummary({
  subtotal,
  deliveryCharge: 40,
  isFirstOrder
})
const navigate = useNavigate()

const handleCheckout = () => {
startCheckout(cartItems, "cart")
navigate("/checkout")
}

return (
<div className="max-w-5xl mx-auto px-4 py-10">
<h2 className="text-3xl font-bold text-primary mb-6">Your Cart</h2>

{cartItems.length === 0 ? (
  <div className="rounded-[24px] bg-[linear-gradient(135deg,rgba(11,43,38,0.88)_0%,rgba(22,56,50,0.84)_100%)] text-white shadow p-6">
    <p>Your cart is empty. Add medicines from the medicines page.</p>
    <Link className="inline-block mt-4 font-semibold text-[#dfe9c9]" to="/medicines">Browse medicines</Link>
  </div>
) : (
  <div className="space-y-4">
    {cartItems.map((item) => (
      <div key={item._id} className="rounded-[22px] border border-[#2f5348] bg-[linear-gradient(135deg,rgba(11,43,38,0.86)_0%,rgba(22,56,50,0.82)_100%)] text-white shadow p-4 flex items-center justify-between gap-4">
        <div>
          <h3 className="font-semibold">{item.name}</h3>
          <p className="text-sm text-[#dfe9c9]">Rs. {item.price} each</p>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-3 py-1 border border-[#8eb69b] rounded bg-[#163832]" onClick={() => updateCartItemQuantity(item._id, item.quantity - 1)}>-</button>
          <span>{item.quantity}</span>
          <button className="px-3 py-1 border border-[#8eb69b] rounded bg-[#163832]" onClick={() => updateCartItemQuantity(item._id, item.quantity + 1)}>+</button>
        </div>
      </div>
    ))}

    <div className="rounded-[22px] bg-[linear-gradient(135deg,#051f20_0%,#235347_100%)] text-white shadow p-4 flex items-center justify-between">
      <span className="font-semibold">Total</span>
      <span className="font-semibold">Rs. {subtotal}</span>
    </div>

    <div className="rounded-[24px] border border-[#2f5348] bg-[linear-gradient(135deg,rgba(237,242,221,0.92)_0%,rgba(247,241,227,0.9)_100%)] p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-extrabold text-slate-900">Offers unlocked</h3>
        <span className="rounded-full bg-[#17313b] px-3 py-1 text-xs font-bold text-white">LIVE</span>
      </div>
      <div className="mt-4 space-y-2 text-sm text-slate-600">
        {offerSummary.appliedOffers.length > 0 ? (
          offerSummary.appliedOffers.map((offer) => (
            <div key={offer.id} className="flex justify-between rounded-2xl bg-white/70 px-4 py-3">
              <span>{offer.label}</span>
              <span className="font-semibold text-[#163832]">- Rs. {offer.savings}</span>
            </div>
          ))
        ) : (
          <p>Add more items to unlock the hanging offers and first-order shipping benefit.</p>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-[#d6e1dc] pt-4 font-extrabold text-slate-900">
        <span>Estimated total after offers</span>
        <span>Rs. {offerSummary.grandTotal}</span>
      </div>
    </div>

    <div className="flex flex-wrap gap-3">
      <button className="rounded-2xl bg-[linear-gradient(135deg,#163832_0%,#235347_100%)] text-white px-5 py-3 font-semibold shadow-lg shadow-[#163832]/20" onClick={handleCheckout}>
        Proceed to Checkout
      </button>
      <Link className="rounded-2xl border border-[#b6d3c0] bg-[#eef5ea] px-5 py-3 font-semibold text-[#234438]" to="/wishlist">
        Open Wishlist
      </Link>
      <Link className="rounded-2xl border border-[#8eb69b] bg-[linear-gradient(135deg,#edf2dd_0%,#dfe9c9_100%)] text-[#163832] px-5 py-3 font-semibold" to="/orders">
        View Orders
      </Link>
    </div>

    <div className="rounded-[24px] border border-[#d8e2d7] bg-[linear-gradient(135deg,rgba(233,240,225,0.9)_0%,rgba(207,227,212,0.72)_100%)] p-5">
      <h3 className="font-extrabold text-[#163832]">Return & replacement policy</h3>
      <p className="mt-3 text-sm leading-6 text-[#557668]">
        Damaged, leaked, or incorrect orders can be reported within 48 hours. Prescription and sealed hygiene products are eligible when the issue is due to fulfilment or packaging error.
      </p>
    </div>
  </div>
)}
</div>
)
}

export default Cart

import React, { useEffect, useMemo, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { FaCheckCircle, FaLock, FaShieldAlt, FaTruckMoving } from "react-icons/fa"
import { calculateOfferSummary, deliveryOptions, paymentOptions } from "../utils/orders"

function Checkout({ checkoutDraft, placeOrder, currentUser, isFirstOrder }) {
const navigate = useNavigate()
const [customer, setCustomer] = useState({
  fullName: "",
  email: "",
  phone: "",
  addressLine: "",
  area: "",
  city: "Kolkata",
  pincode: ""
})
const [deliveryType, setDeliveryType] = useState("normal")
const [paymentMethod, setPaymentMethod] = useState("upi")

const subtotal = useMemo(
  () => (checkoutDraft?.items || []).reduce((total, item) => total + (item.price * item.quantity), 0),
  [checkoutDraft]
)
const deliveryCharge = deliveryOptions[deliveryType]?.charge || 0
const offerSummary = calculateOfferSummary({
  subtotal,
  deliveryCharge,
  isFirstOrder
})
const totalAmount = offerSummary.grandTotal

useEffect(() => {
  if (currentUser) {
    setCustomer((currentCustomer) => ({
      ...currentCustomer,
      fullName: currentCustomer.fullName || currentUser.name || "",
      email: currentUser.email || ""
    }))
  }
}, [currentUser])

const stepState = {
  address: Boolean(customer.fullName && customer.phone && customer.addressLine && customer.area && customer.pincode),
  delivery: Boolean(deliveryType),
  payment: Boolean(paymentMethod),
  review: Boolean(checkoutDraft?.items?.length)
}

const handlePlaceOrder = () => {
  if (!checkoutDraft?.items?.length) {
    return
  }

  const order = placeOrder({
    customer: {
      ...customer,
      fullAddress: `${customer.addressLine}, ${customer.area}, ${customer.city} - ${customer.pincode}`
    },
    deliveryType,
    paymentMethod
  })

  if (order) {
    navigate("/orders")
  }
}

if (!checkoutDraft?.items?.length) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="rounded-xl border border-[#b6d3c0] bg-[linear-gradient(135deg,rgba(233,240,225,0.92)_0%,rgba(207,227,212,0.82)_100%)] p-6 text-[#163832] shadow">
        <p>No items are ready for checkout yet.</p>
        <Link className="mt-4 inline-block font-semibold text-[#355749]" to="/medicines">Go to medicines</Link>
      </div>
    </div>
  )
}

return (
<div className="max-w-6xl mx-auto px-4 py-10">
<div className="mb-8 rounded-[28px] border border-[#b6d3c0] bg-[linear-gradient(135deg,rgba(233,240,225,0.92)_0%,rgba(207,227,212,0.84)_58%,rgba(223,234,221,0.88)_100%)] p-6 shadow-[0_18px_40px_rgba(35,83,71,0.12)]">
  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#557668]">Checkout</p>
  <h1 className="mt-2 text-3xl font-extrabold text-[#102e28]">Secure your order with a clearer step-by-step flow</h1>
  <div className="mt-6 grid gap-3 md:grid-cols-4">
    {[
      { id: "address", label: "Address" },
      { id: "delivery", label: "Delivery" },
      { id: "payment", label: "Payment" },
      { id: "review", label: "Review" }
    ].map((step, index) => (
      <div key={step.id} className={`rounded-[20px] border p-4 ${stepState[step.id] ? "border-[#a9c8b5] bg-[#dfeadd]" : "border-[#c4dbcc] bg-[#eef5ea]/84"}`}>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5a7d6f]">Step {index + 1}</p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <p className="font-bold text-[#163832]">{step.label}</p>
          {stepState[step.id] ? <FaCheckCircle className="text-[#4f7263]" /> : <span className="h-3 w-3 rounded-full bg-[#b8cfbf]"></span>}
        </div>
      </div>
    ))}
  </div>
</div>

<div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
  <div className="space-y-6">
    <div className="rounded-[26px] border border-[#b6d3c0] bg-[linear-gradient(135deg,rgba(233,240,225,0.9)_0%,rgba(207,227,212,0.78)_100%)] p-6 shadow-[0_18px_40px_rgba(35,83,71,0.12)]">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-2xl bg-[#cfe3d4] p-3 text-[#4f7263]"><FaShieldAlt size={18} /></div>
        <div>
          <h3 className="text-xl font-semibold text-[#163832]">Delivery Address</h3>
          <p className="text-sm text-[#557668]">Use a clear, complete address for smoother dispatch.</p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <input className="rounded-2xl border border-[#c4dbcc] bg-[#f1f6ed] p-3 text-[#163832] placeholder:text-[#6b8b7c]" placeholder="Full name" value={customer.fullName} onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}/>
        <input className="rounded-2xl border border-[#c4dbcc] bg-[#f1f6ed] p-3 text-[#163832] placeholder:text-[#6b8b7c]" placeholder="Email address" value={customer.email} onChange={(e) => setCustomer({ ...customer, email: e.target.value })}/>
        <input className="rounded-2xl border border-[#c4dbcc] bg-[#f1f6ed] p-3 text-[#163832] placeholder:text-[#6b8b7c]" placeholder="Phone number" value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}/>
        <input className="rounded-2xl border border-[#c4dbcc] bg-[#f1f6ed] p-3 text-[#163832] placeholder:text-[#6b8b7c] md:col-span-2" placeholder="Flat, house no, street" value={customer.addressLine} onChange={(e) => setCustomer({ ...customer, addressLine: e.target.value })}/>
        <input className="rounded-2xl border border-[#c4dbcc] bg-[#f1f6ed] p-3 text-[#163832] placeholder:text-[#6b8b7c]" placeholder="Area / locality" value={customer.area} onChange={(e) => setCustomer({ ...customer, area: e.target.value })}/>
        <input className="rounded-2xl border border-[#c4dbcc] bg-[#f1f6ed] p-3 text-[#163832] placeholder:text-[#6b8b7c]" placeholder="Pincode" value={customer.pincode} onChange={(e) => setCustomer({ ...customer, pincode: e.target.value })}/>
      </div>
    </div>

    <div className="rounded-[26px] border border-[#2f5348] bg-[linear-gradient(135deg,rgba(11,43,38,0.92)_0%,rgba(22,56,50,0.86)_100%)] p-6 shadow-[0_18px_40px_rgba(5,31,32,0.16)]">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-2xl bg-[#8eb69b]/18 p-3 text-[#d1e7d6]"><FaTruckMoving size={18} /></div>
        <div>
          <h3 className="text-xl font-semibold text-[#f2f7ea]">Delivery Speed</h3>
          <p className="text-sm text-[#c1d4ca]">Choose the speed that fits your urgency.</p>
        </div>
      </div>
      <div className="space-y-3">
        {Object.entries(deliveryOptions).map(([id, option]) => (
          <label key={id} className={`flex items-center justify-between rounded-[20px] border p-4 cursor-pointer ${deliveryType === id ? "border-[#8eb69b]/35 bg-[#8eb69b]/16 text-[#f2f7ea]" : "border-[#456f62] bg-[#163832]/66 text-[#d9e7d8]"}`}>
            <span>
              <input type="radio" name="deliveryType" className="mr-3" checked={deliveryType === id} onChange={() => setDeliveryType(id)}/>
              <span className="font-semibold">{option.label}</span>
              <span className="block text-sm text-[#bcd0c5]">{option.eta}</span>
            </span>
            <span className="font-semibold">Rs. {option.charge}</span>
          </label>
        ))}
      </div>
    </div>

    <div className="rounded-[26px] border border-[#2f5348] bg-[linear-gradient(135deg,rgba(11,43,38,0.92)_0%,rgba(22,56,50,0.86)_100%)] p-6 shadow-[0_18px_40px_rgba(5,31,32,0.16)]">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-2xl bg-[#8eb69b]/18 p-3 text-[#d1e7d6]"><FaLock size={18} /></div>
        <div>
          <h3 className="text-xl font-semibold text-[#f2f7ea]">Payment Method</h3>
          <p className="text-sm text-[#c1d4ca]">Protected checkout with clear payment choices.</p>
        </div>
      </div>
      <div className="grid gap-3">
        {paymentOptions.map((option) => (
          <label key={option.id} className={`rounded-[20px] border p-4 cursor-pointer ${paymentMethod === option.id ? "border-[#8eb69b]/35 bg-[#8eb69b]/16 text-[#f2f7ea]" : "border-[#456f62] bg-[#163832]/66 text-[#d9e7d8]"}`}>
            <input type="radio" name="paymentMethod" className="mr-3" checked={paymentMethod === option.id} onChange={() => setPaymentMethod(option.id)}/>
            <span className="font-semibold">{option.label}</span>
            <span className="mt-1 block text-sm text-[#bcd0c5]">{option.subtitle}</span>
          </label>
        ))}
      </div>
    </div>
  </div>

  <aside className="h-fit rounded-[26px] border border-[#2f5348] bg-[linear-gradient(135deg,rgba(11,43,38,0.94)_0%,rgba(22,56,50,0.88)_100%)] p-6 shadow-[0_18px_40px_rgba(5,31,32,0.16)]">
    <h3 className="text-xl font-semibold text-[#f2f7ea]">Order Summary</h3>
    <div className="mt-4 space-y-4">
      {checkoutDraft.items.map((item) => (
        <div key={item._id} className="flex items-center justify-between gap-3 rounded-[18px] bg-[#8eb69b]/12 p-3">
          <div>
            <p className="font-semibold text-[#f2f7ea]">{item.name}</p>
            <p className="text-sm text-[#bcd0c5]">Qty {item.quantity}</p>
          </div>
          <p className="font-semibold text-[#eef7ea]">Rs. {item.price * item.quantity}</p>
        </div>
      ))}
    </div>

    <div className="mt-6 space-y-2 border-t border-[#3f6f61] pt-4 text-sm text-[#d7e6d8]">
      <div className="flex justify-between"><span>Subtotal</span><span>Rs. {subtotal}</span></div>
      <div className="flex justify-between"><span>Delivery</span><span>Rs. {deliveryCharge}</span></div>
      {offerSummary.appliedOffers.map((offer) => (
        <div key={offer.id} className="flex justify-between text-[#a9d2b5]">
          <span>{offer.label}</span><span>- Rs. {offer.savings}</span>
        </div>
      ))}
      <div className="flex justify-between text-lg font-bold text-[#f2f7ea]"><span>Total</span><span>Rs. {totalAmount}</span></div>
    </div>

    <div className="mt-6 rounded-[24px] bg-[#8eb69b]/14 p-4">
      <h4 className="font-extrabold text-[#f2f7ea]">Delivery confidence</h4>
      <p className="mt-2 text-sm text-[#c1d4ca]">Tamper-aware packing, privacy invoice handling, and clear dispatch estimates before you place the order.</p>
    </div>

    <div className="mt-4 rounded-[24px] bg-[#8eb69b]/12 p-4">
      <h4 className="font-extrabold text-[#f2f7ea]">Secure payment reassurance</h4>
      <p className="mt-2 text-sm text-[#c1d4ca]">Clear payment method display, trusted checkout flow, and order confirmation after successful placement.</p>
    </div>

    <div className="mt-4 rounded-[24px] bg-[#8eb69b]/10 p-4">
      <h4 className="font-extrabold text-[#f2f7ea]">Return & replacement support</h4>
      <p className="mt-2 text-sm text-[#c1d4ca]">Damaged, leaking, or incorrect deliveries can be reported within 48 hours for replacement review.</p>
    </div>

    <button className="w-full mt-6 rounded-2xl bg-[#163832] text-white py-3 font-semibold shadow-lg shadow-[#163832]/20" onClick={handlePlaceOrder}>
      Review & Place Order
    </button>
  </aside>
</div>
</div>
)
}

export default Checkout

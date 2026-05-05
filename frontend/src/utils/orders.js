export const deliveryOptions = {
  normal: { label: "Standard Delivery", charge: 40, eta: "35-45 mins" },
  fast: { label: "Priority Delivery", charge: 90, eta: "20-25 mins" },
  emergency: { label: "Emergency Delivery", charge: 180, eta: "10-15 mins" }
}

export const paymentOptions = [
  { id: "upi", label: "UPI", subtitle: "Pay using Google Pay, PhonePe or Paytm" },
  { id: "card", label: "Card", subtitle: "Debit card or credit card" },
  { id: "cod", label: "Cash on Delivery", subtitle: "Pay when the package arrives" }
]

export const promoOffers = [
  { id: "med20", label: "Flat 20% OFF on Medicines", detail: "Valid above Rs. 499" },
  { id: "bulk10", label: "Buy More, Save More", detail: "Extra 10% OFF above Rs. 999" },
  { id: "flat100", label: "Flat Rs. 100 OFF", detail: "On orders above Rs. 799" },
  { id: "freeShip", label: "Free shipping for 1st order", detail: "Applied once on your first completed order" }
]

export const calculateOfferSummary = ({ subtotal = 0, deliveryCharge = 0, isFirstOrder = false }) => {
  const appliedOffers = []
  let discount = 0
  let shippingDiscount = 0

  if (subtotal > 999) {
    const bulkDiscount = Math.round(subtotal * 0.10)
    discount += bulkDiscount
    appliedOffers.push({
      id: "bulk10",
      label: "Buy More, Save More",
      savings: bulkDiscount
    })
  } else if (subtotal > 499) {
    const medicineDiscount = Math.round(subtotal * 0.20)
    discount += medicineDiscount
    appliedOffers.push({
      id: "med20",
      label: "Flat 20% OFF on Medicines",
      savings: medicineDiscount
    })
  }

  if (subtotal > 799) {
    discount += 100
    appliedOffers.push({
      id: "flat100",
      label: "Flat Rs. 100 OFF",
      savings: 100
    })
  }

  if (isFirstOrder && deliveryCharge > 0) {
    shippingDiscount = deliveryCharge
    appliedOffers.push({
      id: "freeShip",
      label: "Free shipping for 1st order",
      savings: deliveryCharge
    })
  }

  return {
    appliedOffers,
    discount,
    shippingDiscount,
    grandTotal: Math.max(0, subtotal + deliveryCharge - discount - shippingDiscount)
  }
}

export const buildPackagingNotes = (items = []) => {
  const categories = new Set(items.map((item) => item.category))
  const notes = [
    "Tamper-evident sealed outer pouch",
    "Invoice and medicine labels packed separately for privacy",
    "Moisture-protection liner to keep tablets and creams safe"
  ]

  if (categories.has("Skin Care")) {
    notes.push("Leak-resistant sleeve for creams, gels and topical products")
  }

  if (categories.has("Diabetes")) {
    notes.push("Priority rider handling for prescription and routine diabetic medicines")
  }

  if (items.length >= 3) {
    notes.push("Compartment packing so each product stays easy to identify")
  }

  return notes
}

export const getOrderStatusSteps = (createdAt) => {
  const elapsedMinutes = Math.max(
    0,
    Math.floor((Date.now() - new Date(createdAt).getTime()) / 60000)
  )

  return [
    { label: "Processing", done: elapsedMinutes >= 0, time: "Order received" },
    { label: "Packed", done: elapsedMinutes >= 2, time: "Pharmacy packed your items" },
    { label: "Out for Delivery", done: elapsedMinutes >= 5, time: "Rider picked up package" },
    { label: "Delivered", done: elapsedMinutes >= 12, time: "Expected drop-off window" }
  ]
}

export const getCurrentOrderStatus = (createdAt) => {
  const steps = getOrderStatusSteps(createdAt)
  const currentStep = [...steps].reverse().find((step) => step.done)

  return currentStep ? currentStep.label : "Processing"
}

export const getOrderTimelineNotifications = (createdAt) => {
  const steps = getOrderStatusSteps(createdAt)

  return steps
    .filter((step) => step.done)
    .map((step, index) => ({
      id: `${step.label}-${index}`,
      title: step.label,
      message:
        step.label === "Processing"
          ? "Your order has been received and the pharmacy is reviewing the items."
          : step.label === "Packed"
            ? "Packed: your medicines have been sealed, checked, and made ready for dispatch."
            : step.label === "Out for Delivery"
              ? "Out for delivery: the rider is carrying your order right now."
              : "Delivered: your package has reached the delivery location.",
      time: step.time
    }))
}

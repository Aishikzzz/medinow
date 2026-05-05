import React, { useEffect, useState } from "react"
import {BrowserRouter as Router,Routes,Route} from "react-router-dom"

import Home from "./pages/Home"
import Medicines from "./pages/Medicines"
import MedicineDetails from "./pages/MedicineDetails"
import Cart from "./pages/Cart"
import Checkout from "./pages/Checkout"
import Orders from "./pages/Orders"
import TrackOrder from "./pages/TrackOrder"
import Wishlist from "./pages/Wishlist"
import AmbulanceSupport from "./pages/AmbulanceSupport"
import AmbulanceBooking from "./pages/AmbulanceBooking"
import AmbulancePayment from "./pages/AmbulancePayment"
import AmbulanceTracking from "./pages/AmbulanceTracking"
import Account from "./pages/Account"
import Login from "./pages/Login"
import Register from "./pages/Register"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import AIPharmacistChat from "./components/AIPharmacistChat"
import WelcomeScreen from "./components/WelcomeScreen"
import { buildPackagingNotes, deliveryOptions, getCurrentOrderStatus } from "./utils/orders"
import { findAmbulanceById } from "./data/ambulanceData"

function App(){
const [showWelcomeScreen, setShowWelcomeScreen] = useState(true)
const [isClosingWelcomeScreen, setIsClosingWelcomeScreen] = useState(false)
const [cartItems, setCartItems] = useState(() => {
  const savedCart = window.localStorage.getItem("medinow-cart")

  if (!savedCart) {
    return []
  }

  try {
    return JSON.parse(savedCart)
  } catch {
    return []
  }
})
const [checkoutDraft, setCheckoutDraft] = useState(() => {
  const savedDraft = window.localStorage.getItem("medinow-checkout-draft")

  if (!savedDraft) {
    return null
  }

  try {
    return JSON.parse(savedDraft)
  } catch {
    return null
  }
})
const [orders, setOrders] = useState(() => {
  const savedOrders = window.localStorage.getItem("medinow-orders")

  if (!savedOrders) {
    return []
  }

  try {
    return JSON.parse(savedOrders)
  } catch {
    return []
  }
})
const [ambulanceDraft, setAmbulanceDraft] = useState(() => {
  const savedDraft = window.localStorage.getItem("medinow-ambulance-draft")

  if (!savedDraft) {
    return null
  }

  try {
    return JSON.parse(savedDraft)
  } catch {
    return null
  }
})
const [ambulanceBookings, setAmbulanceBookings] = useState(() => {
  const savedBookings = window.localStorage.getItem("medinow-ambulance-bookings")

  if (!savedBookings) {
    return []
  }

  try {
    return JSON.parse(savedBookings)
  } catch {
    return []
  }
})
const [registeredUsers, setRegisteredUsers] = useState(() => {
  const savedUsers = window.localStorage.getItem("medinow-users")

  if (!savedUsers) {
    return []
  }

  try {
    return JSON.parse(savedUsers)
  } catch {
    return []
  }
})
const [wishlistItems, setWishlistItems] = useState(() => {
  const savedWishlist = window.localStorage.getItem("medinow-wishlist")

  if (!savedWishlist) {
    return []
  }

  try {
    return JSON.parse(savedWishlist)
  } catch {
    return []
  }
})
const [currentUser, setCurrentUser] = useState(() => {
  const savedUser = window.localStorage.getItem("medinow-current-user")

  if (!savedUser) {
    return null
  }

  try {
    return JSON.parse(savedUser)
  } catch {
    return null
  }
})

useEffect(() => {
  window.localStorage.setItem("medinow-cart", JSON.stringify(cartItems))
}, [cartItems])

useEffect(() => {
  if (checkoutDraft) {
    window.localStorage.setItem("medinow-checkout-draft", JSON.stringify(checkoutDraft))
    return
  }

  window.localStorage.removeItem("medinow-checkout-draft")
}, [checkoutDraft])

useEffect(() => {
  window.localStorage.setItem("medinow-orders", JSON.stringify(orders))
}, [orders])

useEffect(() => {
  if (ambulanceDraft) {
    window.localStorage.setItem("medinow-ambulance-draft", JSON.stringify(ambulanceDraft))
    return
  }

  window.localStorage.removeItem("medinow-ambulance-draft")
}, [ambulanceDraft])

useEffect(() => {
  window.localStorage.setItem("medinow-ambulance-bookings", JSON.stringify(ambulanceBookings))
}, [ambulanceBookings])

useEffect(() => {
  window.localStorage.setItem("medinow-users", JSON.stringify(registeredUsers))
}, [registeredUsers])

useEffect(() => {
  window.localStorage.setItem("medinow-wishlist", JSON.stringify(wishlistItems))
}, [wishlistItems])

useEffect(() => {
  if (currentUser) {
    window.localStorage.setItem("medinow-current-user", JSON.stringify(currentUser))
    return
  }

  window.localStorage.removeItem("medinow-current-user")
}, [currentUser])

useEffect(() => {
  const closingTimer = window.setTimeout(() => {
    setIsClosingWelcomeScreen(true)
  }, 3200)

  const hideTimer = window.setTimeout(() => {
    setShowWelcomeScreen(false)
  }, 4300)

  return () => {
    window.clearTimeout(closingTimer)
    window.clearTimeout(hideTimer)
  }
}, [])

useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible")
          observer.unobserve(entry.target)
        }
      })
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -40px 0px"
    }
  )

  const observeRevealNodes = () => {
    const revealNodes = Array.from(document.querySelectorAll("[data-reveal]"))

    revealNodes.forEach((node) => {
      if (!node.classList.contains("is-visible")) {
        observer.observe(node)
      }
    })
  }

  observeRevealNodes()

  const mutationObserver = new MutationObserver(() => {
    observeRevealNodes()
  })

  mutationObserver.observe(document.body, {
    childList: true,
    subtree: true
  })

  return () => {
    mutationObserver.disconnect()
    observer.disconnect()
  }
}, [showWelcomeScreen])

const addToCart = (medicine) => {
  setCartItems((currentItems) => {
    const existingItem = currentItems.find((item) => item._id === medicine._id)

    if (existingItem) {
      return currentItems.map((item) =>
        item._id === medicine._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    }

    return [...currentItems, { ...medicine, quantity: 1 }]
  })
}

const updateCartItemQuantity = (medicineId, nextQuantity) => {
  setCartItems((currentItems) => {
    if (nextQuantity <= 0) {
      return currentItems.filter((item) => item._id !== medicineId)
    }

    return currentItems.map((item) =>
      item._id === medicineId ? { ...item, quantity: nextQuantity } : item
    )
  })
}

const toggleWishlist = (medicine) => {
  if (!medicine?._id) {
    return
  }

  setWishlistItems((currentItems) => {
    const alreadySaved = currentItems.some((item) => item._id === medicine._id)

    if (alreadySaved) {
      return currentItems.filter((item) => item._id !== medicine._id)
    }

    return [...currentItems, medicine]
  })
}

const isWishlisted = (medicineId) => wishlistItems.some((item) => item._id === medicineId)

const startCheckout = (items, source = "cart") => {
  setCheckoutDraft({
    items,
    source,
    startedAt: new Date().toISOString()
  })
}

const placeOrder = ({ customer, deliveryType, paymentMethod }) => {
  if (!checkoutDraft?.items?.length) {
    return null
  }

  const subtotal = checkoutDraft.items.reduce(
    (total, item) => total + (item.price * item.quantity),
    0
  )
  const deliveryCharge = deliveryOptions[deliveryType]?.charge || 0
  const orderId = `MDN-${Date.now().toString().slice(-6)}`
  const createdAt = new Date().toISOString()

  const order = {
    id: orderId,
    items: checkoutDraft.items,
    customer: {
      ...customer,
      email: currentUser?.email || customer.email || ""
    },
    subtotal,
    deliveryType,
    deliveryCharge,
    paymentMethod,
    paymentStatus: paymentMethod === "cod" ? "Pay on delivery" : "Paid online",
    packagingNotes: buildPackagingNotes(checkoutDraft.items),
    createdAt,
    eta: deliveryOptions[deliveryType]?.eta || deliveryOptions.normal.eta,
    trackingId: `TRK-${Date.now().toString().slice(-8)}`,
    status: getCurrentOrderStatus(createdAt),
    rider: {
      name: "Aman Verma",
      phone: "+91 98765 43210"
    },
    mapQuery: encodeURIComponent(`${customer.city} pharmacy delivery route`),
    totalAmount: subtotal + deliveryCharge
  }

  setOrders((currentOrders) => [order, ...currentOrders])

  if (checkoutDraft.source === "cart") {
    const draftIds = new Set(checkoutDraft.items.map((item) => item._id))
    setCartItems((currentItems) => currentItems.filter((item) => !draftIds.has(item._id)))
  }

  setCheckoutDraft(null)
  return order
}

const startAmbulanceBooking = (ambulance) => {
  if (!ambulance) {
    return
  }

  const nextDraft = {
    ambulance,
    startedAt: new Date().toISOString()
  }

  setAmbulanceDraft(nextDraft)
  window.localStorage.setItem("medinow-ambulance-draft", JSON.stringify(nextDraft))
}

const saveAmbulanceBookingDetails = ({ customer, paymentMethod }) => {
  setAmbulanceDraft((currentDraft) => {
    const nextDraft = {
      ...(currentDraft || {}),
      ambulance: currentDraft?.ambulance || findAmbulanceById(currentDraft?.ambulance?.id),
      customer,
      paymentMethod
    }

    window.localStorage.setItem("medinow-ambulance-draft", JSON.stringify(nextDraft))
    return nextDraft
  })
}

const finalizeAmbulanceBooking = ({ paymentMethod, paymentStatus, paymentMeta }) => {
  if (!ambulanceDraft?.ambulance || !ambulanceDraft?.customer) {
    return null
  }

  const createdAt = new Date().toISOString()
  const booking = {
    id: `AMB-${Date.now().toString().slice(-6)}`,
    trackingId: `AMBTRK-${Date.now().toString().slice(-8)}`,
    ambulance: ambulanceDraft.ambulance,
    customer: ambulanceDraft.customer,
    paymentMethod,
    paymentStatus,
    paymentMeta,
    createdAt,
    driver: {
      name: "Rakesh Saha",
      phone: "+91 91234 56789"
    },
    eta: `${ambulanceDraft.ambulance.etaMins} mins`
  }

  setAmbulanceBookings((currentBookings) => {
    const nextBookings = [booking, ...currentBookings]
    window.localStorage.setItem("medinow-ambulance-bookings", JSON.stringify(nextBookings))
    return nextBookings
  })
  setAmbulanceDraft(null)
  window.localStorage.removeItem("medinow-ambulance-draft")
  return booking
}

const registerUser = ({ name, email, password }) => {
  const normalizedEmail = email.toLowerCase().trim()
  const existingUser = registeredUsers.find((user) => user.email === normalizedEmail)

  if (existingUser) {
    return { ok: false, message: "An account with this email already exists." }
  }

  const newUser = {
    id: `user-${Date.now()}`,
    name: name.trim(),
    email: normalizedEmail,
    password
  }

  setRegisteredUsers((currentUsers) => [...currentUsers, newUser])
  setCurrentUser({ id: newUser.id, name: newUser.name, email: newUser.email })

  return { ok: true, user: newUser }
}

const loginUser = ({ email, password }) => {
  const normalizedEmail = email.toLowerCase().trim()
  const existingUser = registeredUsers.find(
    (user) => user.email === normalizedEmail && user.password === password
  )

  if (!existingUser) {
    return { ok: false, message: "Invalid email or password." }
  }

  setCurrentUser({ id: existingUser.id, name: existingUser.name, email: existingUser.email })
  return { ok: true, user: existingUser }
}

const logoutUser = () => {
  setCurrentUser(null)
}

const findOrderById = (orderId) => orders.find((order) => order.id === orderId)
const findAmbulanceBookingById = (bookingId) => {
  const currentMatch = ambulanceBookings.find((booking) => booking.id === bookingId)

  if (currentMatch) {
    return currentMatch
  }

  try {
    const savedBookings = JSON.parse(window.localStorage.getItem("medinow-ambulance-bookings") || "[]")
    return savedBookings.find((booking) => booking.id === bookingId)
  } catch {
    return null
  }
}
const userOrders = currentUser
  ? orders.filter((order) => order.customer?.email === currentUser.email)
  : []
const isFirstOrder = userOrders.length === 0

return(

<Router>

<div className={`min-h-screen flex flex-col transition-opacity duration-700 ${showWelcomeScreen ? "opacity-0" : "opacity-100"}`}>

<Navbar
cartCount={cartItems.reduce((total, item) => total + item.quantity, 0)}
orderCount={userOrders.length}
wishlistCount={wishlistItems.length}
currentUser={currentUser}
logoutUser={logoutUser}
/>

<div className="flex-grow">

<Routes>

<Route path="/" element={<Home addToCart={addToCart} startCheckout={startCheckout}/>}/>
<Route path="/medicines" element={<Medicines addToCart={addToCart} startCheckout={startCheckout} toggleWishlist={toggleWishlist} isWishlisted={isWishlisted}/>}/>
<Route path="/medicines/:medicineId" element={<MedicineDetails addToCart={addToCart} startCheckout={startCheckout} isFirstOrder={isFirstOrder} toggleWishlist={toggleWishlist} isWishlisted={isWishlisted}/>}/>
<Route path="/ambulance" element={<AmbulanceSupport startAmbulanceBooking={startAmbulanceBooking}/>}/>
<Route path="/ambulance/book/:ambulanceId" element={<AmbulanceBooking ambulanceDraft={ambulanceDraft} saveAmbulanceBookingDetails={saveAmbulanceBookingDetails}/>}/>
<Route path="/ambulance/payment" element={<AmbulancePayment ambulanceDraft={ambulanceDraft} finalizeAmbulanceBooking={finalizeAmbulanceBooking}/>}/>
<Route path="/ambulance/track/:bookingId" element={<AmbulanceTracking findAmbulanceBookingById={findAmbulanceBookingById}/>}/>
<Route path="/cart" element={<Cart cartItems={cartItems} updateCartItemQuantity={updateCartItemQuantity} startCheckout={startCheckout} isFirstOrder={isFirstOrder}/>}/>
<Route path="/checkout" element={<Checkout checkoutDraft={checkoutDraft} placeOrder={placeOrder} currentUser={currentUser} isFirstOrder={isFirstOrder}/>}/>
<Route path="/orders" element={<Orders orders={userOrders} currentUser={currentUser}/>}/>
<Route path="/orders/:orderId/track" element={<TrackOrder findOrderById={findOrderById}/>}/>
<Route path="/wishlist" element={<Wishlist wishlistItems={wishlistItems} toggleWishlist={toggleWishlist} startCheckout={startCheckout} addToCart={addToCart}/>}/>
<Route path="/account" element={<Account currentUser={currentUser} orders={userOrders} wishlistItems={wishlistItems} logoutUser={logoutUser}/>}/>
<Route path="/login" element={<Login loginUser={loginUser} currentUser={currentUser}/>}/>
<Route path="/register" element={<Register registerUser={registerUser} currentUser={currentUser}/>}/>

</Routes>

</div>

<Footer/>
<AIPharmacistChat/>

</div>

{showWelcomeScreen ? <WelcomeScreen isClosing={isClosingWelcomeScreen} /> : null}

</Router>

)

}

export default App

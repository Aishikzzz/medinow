import React from "react"
import { Link } from "react-router-dom"
import { FaAmbulance, FaCheckCircle, FaShieldAlt, FaTruck } from "react-icons/fa"
import HeroBanner from "../components/HeroBanner"
import CategorySection from "../components/CategorySection"
import EmergencyMode from "../components/EmergencyMode"
import OfferShowcase from "../components/OfferShowcase"
import PharmacySection from "../components/PharmacySection"
import ProductShelves from "../components/ProductShelves"
import ReviewSection from "../components/ReviewSection"

function Home({ addToCart, startCheckout }){

return(

<div className="relative overflow-hidden">
<div className="section-glow section-glow--left" />
<div className="section-glow section-glow--right" />

<HeroBanner/>

<section className="max-w-7xl mx-auto px-4 pt-10" data-reveal>
  <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
    <div className="glass-card rounded-[30px] border border-[#b6d3c0] bg-[linear-gradient(135deg,rgba(233,240,225,0.9)_0%,rgba(207,227,212,0.82)_56%,rgba(223,234,221,0.88)_100%)] p-6 shadow-[0_16px_40px_rgba(35,83,71,0.12)] backdrop-blur-xl">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#527565]">Why Trust MediNow</p>
      <h2 className="mt-3 text-3xl font-extrabold text-[#102e28]">Built to feel safer, cleaner, and more dependable.</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="glass-card rounded-[22px] border border-[#c3dacb] bg-[linear-gradient(135deg,rgba(249,252,246,0.94)_0%,rgba(225,237,224,0.86)_100%)] p-4 shadow-[0_14px_28px_rgba(142,182,155,0.16)]">
          <div className="mb-3 inline-flex rounded-2xl bg-[#cfe3d4] p-3 text-[#4f7263]"><FaShieldAlt size={18} /></div>
          <p className="font-bold text-[#163832]">Genuine medicines</p>
          <p className="mt-2 text-sm leading-6 text-[#557668]">Clear product guidance, verified care categories, and better reorder trust.</p>
        </div>
        <div className="glass-card rounded-[22px] border border-[#c3dacb] bg-[linear-gradient(135deg,rgba(249,252,246,0.94)_0%,rgba(225,237,224,0.86)_100%)] p-4 shadow-[0_14px_28px_rgba(142,182,155,0.16)]">
          <div className="mb-3 inline-flex rounded-2xl bg-[#cfe3d4] p-3 text-[#4f7263]"><FaTruck size={18} /></div>
          <p className="font-bold text-[#163832]">Emergency dispatch standards</p>
          <p className="mt-2 text-sm leading-6 text-[#557668]">Faster delivery visibility, urgent delivery routing, and dependable order handling.</p>
        </div>
        <div className="glass-card rounded-[22px] border border-[#c3dacb] bg-[linear-gradient(135deg,rgba(249,252,246,0.94)_0%,rgba(225,237,224,0.86)_100%)] p-4 shadow-[0_14px_28px_rgba(142,182,155,0.16)]">
          <div className="mb-3 inline-flex rounded-2xl bg-[#cfe3d4] p-3 text-[#4f7263]"><FaCheckCircle size={18} /></div>
          <p className="font-bold text-[#163832]">Replacement confidence</p>
          <p className="mt-2 text-sm leading-6 text-[#557668]">Damaged, leaked, or incorrect orders can be reported clearly with a visible policy.</p>
        </div>
        <div className="glass-card rounded-[22px] border border-[#c3dacb] bg-[linear-gradient(135deg,rgba(249,252,246,0.94)_0%,rgba(225,237,224,0.86)_100%)] p-4 shadow-[0_14px_28px_rgba(142,182,155,0.16)]">
          <div className="mb-3 inline-flex rounded-2xl bg-[#cfe3d4] p-3 text-[#4f7263]"><FaAmbulance size={18} /></div>
          <p className="font-bold text-[#163832]">Separate ambulance support</p>
          <p className="mt-2 text-sm leading-6 text-[#557668]">A dedicated flow for ambulance availability, booking, payment, and tracking.</p>
        </div>
      </div>
    </div>

    <div className="glass-card rounded-[30px] border border-[#c4dbcc] bg-[linear-gradient(135deg,rgba(223,234,221,0.92)_0%,rgba(199,222,205,0.82)_58%,rgba(233,240,225,0.86)_100%)] p-6 shadow-[0_16px_40px_rgba(35,83,71,0.12)] backdrop-blur-xl">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#5a7d6f]">How It Works</p>
      <h2 className="mt-3 text-3xl font-extrabold text-[#102e28]">A simpler care journey from search to doorstep.</h2>
      <div className="mt-6 space-y-4">
        <div className="glass-card rounded-[22px] border border-[#c3dacb] bg-[linear-gradient(135deg,rgba(249,252,246,0.94)_0%,rgba(229,239,228,0.88)_100%)] p-4 shadow-[0_14px_28px_rgba(142,182,155,0.16)]">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5a7d6f]">1. Search and compare</p>
          <p className="mt-2 font-bold text-[#163832]">Browse by category, trust markers, and care need.</p>
        </div>
        <div className="glass-card rounded-[22px] border border-[#c3dacb] bg-[linear-gradient(135deg,rgba(249,252,246,0.94)_0%,rgba(229,239,228,0.88)_100%)] p-4 shadow-[0_14px_28px_rgba(142,182,155,0.16)]">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5a7d6f]">2. Choose delivery confidence</p>
          <p className="mt-2 font-bold text-[#163832]">See urgent delivery, offers, packaging notes, and guidance before you pay.</p>
        </div>
        <div className="glass-card rounded-[22px] border border-[#c3dacb] bg-[linear-gradient(135deg,rgba(249,252,246,0.94)_0%,rgba(229,239,228,0.88)_100%)] p-4 shadow-[0_14px_28px_rgba(142,182,155,0.16)]">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5a7d6f]">3. Get support when needed</p>
          <p className="mt-2 font-bold text-[#163832]">Use pharmacy emergency mode or switch to a dedicated ambulance flow separately.</p>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/medicines" className="accent-action rounded-2xl border border-[#8eb69b]/35 bg-[linear-gradient(135deg,#8eb69b_0%,#5f8a79_100%)] px-5 py-3 font-semibold text-[#08221e] shadow-lg shadow-[#051f20]/20">Shop Store</Link>
        <Link to="/ambulance" className="accent-action rounded-2xl border border-[#b6d3c0] bg-[#e7f0e3] px-5 py-3 font-semibold text-[#29463a]">Ambulance Support</Link>
      </div>
    </div>
  </div>

  <div className="mt-4 grid gap-4 md:grid-cols-3">
    <div className="glass-card rounded-[24px] border border-[#c3dacb] bg-[linear-gradient(135deg,rgba(233,240,225,0.86)_0%,rgba(207,227,212,0.7)_100%)] p-5 shadow-sm backdrop-blur-xl">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5a7d6f]">Care promise</p>
      <p className="mt-3 font-semibold text-[#163832]">Sealed medicine packaging</p>
      <p className="mt-2 text-sm leading-6 text-[#557668]">Sensitive products are packed with safer handling and cleaner delivery care.</p>
    </div>
    <div className="glass-card rounded-[24px] border border-[#c3dacb] bg-[linear-gradient(135deg,rgba(233,240,225,0.86)_0%,rgba(207,227,212,0.7)_100%)] p-5 shadow-sm backdrop-blur-xl">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5a7d6f]">Live clarity</p>
      <p className="mt-3 font-semibold text-[#163832]">Transparent delivery updates</p>
      <p className="mt-2 text-sm leading-6 text-[#557668]">Track riders, order progress, and urgent dispatch visibility without confusion.</p>
    </div>
    <div className="glass-card rounded-[24px] border border-[#c3dacb] bg-[linear-gradient(135deg,rgba(233,240,225,0.86)_0%,rgba(207,227,212,0.7)_100%)] p-5 shadow-sm backdrop-blur-xl">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5a7d6f]">Support standard</p>
      <p className="mt-3 font-semibold text-[#163832]">Replacement and emergency help</p>
      <p className="mt-2 text-sm leading-6 text-[#557668]">Visible policy support for order issues, urgent dispatch, and separate ambulance assistance.</p>
    </div>
  </div>
</section>

<CategorySection/>
<OfferShowcase/>
<EmergencyMode startCheckout={startCheckout}/>
<ProductShelves addToCart={addToCart} startCheckout={startCheckout}/>
<PharmacySection/>
<ReviewSection/>

</div>

)

}

export default Home

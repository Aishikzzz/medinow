import React from "react"
import { Link } from "react-router-dom"
import { FaCapsules, FaHeartbeat, FaShieldAlt, FaStethoscope, FaTruck, FaUserMd } from "react-icons/fa"

function HeroBanner(){

return(

<section className="max-w-7xl mx-auto px-4 pt-8" data-reveal>
<div className="glass-card relative overflow-hidden rounded-[34px] border border-[#b6d3c0] bg-[linear-gradient(135deg,#dfeadd 0%,#bfd7c6 48%,#d7e5d2 100%)] shadow-[0_24px_70px_rgba(35,83,71,0.12)]">
<div className="absolute -left-14 top-6 h-40 w-40 rounded-full bg-[#8eb69b]/28 blur-3xl"/>
<div className="absolute right-0 top-10 h-44 w-44 rounded-full bg-[#a8cdb5]/24 blur-3xl"/>
<div className="floating-med-icon floating-med-icon--one"><FaCapsules size={18} /></div>
<div className="floating-med-icon floating-med-icon--two"><FaHeartbeat size={18} /></div>
<div className="floating-med-icon floating-med-icon--three"><FaStethoscope size={18} /></div>

<div className="relative grid gap-0 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
<div className="flex h-full flex-col justify-center px-8 py-10 md:px-10 md:py-12">
<div className="inline-flex rounded-full border border-[#9fbfad] bg-[#edf4e8]/70 px-4 py-2 text-sm font-semibold text-[#37584a] shadow-sm backdrop-blur-xl">
Licensed pharmacy support
</div>

<h1 className="mt-6 max-w-xl text-4xl font-extrabold leading-tight text-[#102e28] md:text-5xl">
Trusted medicines, cleaner care, and faster help when it matters most.
</h1>

<p className="mt-5 max-w-2xl text-base leading-7 text-[#45695c] md:text-lg">
Shop healthcare essentials with verified guidance, transparent offers, fast delivery options, and a calmer pharmacy experience built for trust.
</p>

<div className="mt-8 flex flex-wrap gap-4">
<Link to="/medicines" className="accent-action rounded-2xl border border-[#729b89] bg-[linear-gradient(135deg,#7db09a_0%,#5f8a79_100%)] px-6 py-3 font-semibold text-[#0b2823] shadow-lg shadow-[#235347]/16 transition hover:-translate-y-0.5">
Browse Medicines
</Link>
<a href="#emergency-mode" className="accent-action rounded-2xl border border-[#a6c6b2] bg-[linear-gradient(135deg,rgba(233,240,225,0.72)_0%,rgba(200,222,208,0.6)_100%)] px-6 py-3 font-semibold text-[#29463a] shadow-sm transition hover:bg-[#d7e6d5]">
Emergency Delivery
</a>
</div>

<div className="mt-8 grid gap-3 sm:grid-cols-3">
  <div className="glass-card rounded-[22px] border border-[#b6d3c0] bg-[linear-gradient(135deg,rgba(237,244,232,0.78)_0%,rgba(207,227,212,0.58)_100%)] p-4 backdrop-blur-xl">
    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#517565]">Customer trust</p>
    <p className="mt-2 text-2xl font-extrabold text-[#163832]">4.8/5</p>
    <p className="mt-1 text-sm text-[#557668]">Loved for cleaner orders and easier pharmacy browsing.</p>
  </div>
  <div className="glass-card rounded-[22px] border border-[#b6d3c0] bg-[linear-gradient(135deg,rgba(237,244,232,0.78)_0%,rgba(207,227,212,0.58)_100%)] p-4 backdrop-blur-xl">
    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#517565]">Urgent support</p>
    <p className="mt-2 text-2xl font-extrabold text-[#163832]">24/7</p>
    <p className="mt-1 text-sm text-[#557668]">Emergency delivery and separate ambulance availability flow.</p>
  </div>
  <div className="glass-card rounded-[22px] border border-[#b6d3c0] bg-[linear-gradient(135deg,rgba(237,244,232,0.78)_0%,rgba(207,227,212,0.58)_100%)] p-4 backdrop-blur-xl">
    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#517565]">Packaging care</p>
    <p className="mt-2 text-2xl font-extrabold text-[#163832]">Sealed</p>
    <p className="mt-1 text-sm text-[#557668]">Safer handoff, clear tracking, and better order protection.</p>
  </div>
</div>
</div>

<div className="relative p-5 lg:p-7">
<div className="glass-card h-full overflow-hidden rounded-[30px] border border-[#b6d3c0] bg-[linear-gradient(180deg,rgba(233,240,225,0.74)_0%,rgba(206,226,211,0.62)_42%,rgba(183,214,193,0.58)_100%)] p-4 shadow-[0_18px_40px_rgba(35,83,71,0.12)]">
<img
src="/assets/hero-pharmacy-soft.jpeg"
alt="Hands holding medicine bottles and prescription labels"
className="h-[280px] w-full rounded-[24px] object-cover md:h-[330px] lg:h-[360px]"
/>

<div className="glass-card mt-4 rounded-[24px] border border-[#b6d3c0] bg-[linear-gradient(135deg,rgba(237,244,232,0.86)_0%,rgba(207,227,212,0.7)_100%)] p-5 shadow-lg backdrop-blur-xl">
<p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4f7263]">Why trust MediNow</p>
<div className="mt-4 grid gap-3">
<div className="flex items-start gap-3 rounded-[18px] bg-[#eef5ea]/72 p-3">
  <div className="rounded-2xl bg-[#cfe3d4] p-3 text-[#4f7263]"><FaShieldAlt size={18} /></div>
  <div>
    <p className="font-semibold text-[#163832]">Genuine medicine assurance</p>
    <p className="mt-1 text-sm text-[#557668]">Clear product guidance and safer reorder confidence.</p>
  </div>
</div>
<div className="flex items-start gap-3 rounded-[18px] bg-[#eef5ea]/72 p-3">
  <div className="rounded-2xl bg-[#cfe3d4] p-3 text-[#4f7263]"><FaTruck size={18} /></div>
  <div>
    <p className="font-semibold text-[#163832]">Emergency dispatch standards</p>
    <p className="mt-1 text-sm text-[#557668]">Fast pharmacy fulfilment and clearer delivery windows.</p>
  </div>
</div>
<div className="flex items-start gap-3 rounded-[18px] bg-[#eef5ea]/72 p-3">
  <div className="rounded-2xl bg-[#cfe3d4] p-3 text-[#4f7263]"><FaUserMd size={18} /></div>
  <div>
    <p className="font-semibold text-[#163832]">Pharmacist-first guidance</p>
    <p className="mt-1 text-sm text-[#557668]">Safer dosage, warning, and alternative selection support.</p>
  </div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>

)

}

export default HeroBanner

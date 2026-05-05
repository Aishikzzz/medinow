import React from "react"
import { emergencyPharmacies } from "../data/medicineCatalog"

function PharmacySection(){

return(

<section className="max-w-7xl mx-auto px-4 py-12">

<div className="mb-6 flex items-end justify-between gap-4">
<div>
<p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#667342]">Partner Network</p>
<h2 className="mt-2 text-3xl font-extrabold text-slate-900">
Nearby pharmacies with live dispatch
</h2>
</div>
<p className="max-w-md text-sm leading-6 text-slate-500">
Open-now pharmacies, emergency riders and late-night coverage across your nearby service areas.
</p>
</div>

<div className="grid gap-6 md:grid-cols-3">

{emergencyPharmacies.map((pharmacy, index) => (
<div key={pharmacy.id} className={`soft-rise relative overflow-hidden rounded-[26px] border border-[#dde2cd] p-6 shadow-[0_14px_30px_rgba(58,64,38,0.08)] transition hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(58,64,38,0.14)] ${index === 0 ? "bg-[linear-gradient(135deg,#f4f7ea_0%,#ffffff_72%)]" : index === 1 ? "bg-[linear-gradient(135deg,#eef3e1_0%,#ffffff_72%)]" : "bg-[linear-gradient(135deg,#f8f3e9_0%,#ffffff_72%)]"}`}>
<div className={`absolute inset-x-0 top-0 h-1.5 ${index === 0 ? "bg-[linear-gradient(90deg,#163832_0%,#235347_100%)]" : index === 1 ? "bg-[linear-gradient(90deg,#235347_0%,#8eb69b_100%)]" : "bg-[linear-gradient(90deg,#667342_0%,#8eb69b_100%)]"}`}></div>
<div className="flex items-start justify-between gap-3">
<div>
<h3 className="text-lg font-bold text-slate-900">{pharmacy.name}</h3>
<p className="mt-1 text-sm text-slate-500">{pharmacy.area}</p>
</div>
<span className="rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-[#667342] shadow-sm">
Open now
</span>
</div>

<div className="mt-5 grid grid-cols-2 gap-4">
<div className="rounded-[22px] bg-white/75 p-4 shadow-sm">
<p className="text-xs uppercase tracking-[0.18em] text-slate-400">Distance</p>
<p className="mt-1 font-bold text-slate-900">{pharmacy.distanceKm} km</p>
</div>
<div className="rounded-[22px] bg-white/75 p-4 shadow-sm">
<p className="text-xs uppercase tracking-[0.18em] text-slate-400">ETA</p>
<p className="mt-1 font-bold text-slate-900">{pharmacy.etaMins} mins</p>
</div>
</div>

<div className="mt-5 flex flex-wrap gap-2">
{pharmacy.services.map((service) => (
<span key={service} className="rounded-full bg-[#eef2dd] px-3 py-1 text-xs font-semibold text-[#505d33]">
{service}
</span>
))}
</div>
</div>
))}

</div>

</section>

)

}

export default PharmacySection

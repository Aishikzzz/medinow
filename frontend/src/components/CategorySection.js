import React from "react"
import { Link } from "react-router-dom"
import { FaAllergies, FaHeartbeat, FaPills, FaSyringe, FaTint, FaLeaf, FaBaby, FaPumpSoap } from "react-icons/fa"

const categories=[
{ name:"Pain Relief", icon:FaPills, accent:"from-[#163832] to-[#235347]", iconBg:"bg-[#8eb69b]/18", iconColor:"text-[#d5ebda]" },
{ name:"Diabetes", icon:FaSyringe, accent:"from-[#0b2b26] to-[#235347]", iconBg:"bg-[#8eb69b]/18", iconColor:"text-[#d5ebda]" },
{ name:"Heart Care", icon:FaHeartbeat, accent:"from-[#163832] to-[#2e6758]", iconBg:"bg-[#8eb69b]/18", iconColor:"text-[#d5ebda]" },
{ name:"Skin Care", icon:FaTint, accent:"from-[#235347] to-[#3d6d60]", iconBg:"bg-[#8eb69b]/18", iconColor:"text-[#edf7ea]" },
{ name:"Vitamins", icon:FaLeaf, accent:"from-[#235347] to-[#5d8a77]", iconBg:"bg-[#8eb69b]/18", iconColor:"text-[#edf7ea]" },
{ name:"Allergy Care", icon:FaAllergies, accent:"from-[#163832] to-[#3f7567]", iconBg:"bg-[#8eb69b]/18", iconColor:"text-[#edf7ea]" },
{ name:"Baby Care", icon:FaBaby, accent:"from-[#235347] to-[#6b9382]", iconBg:"bg-[#8eb69b]/18", iconColor:"text-[#f4f8ee]" },
{ name:"Body Hygiene", icon:FaPumpSoap, accent:"from-[#0b2b26] to-[#4c7d6d]", iconBg:"bg-[#8eb69b]/18", iconColor:"text-[#edf7ea]" }
]

function CategorySection(){

return(

<section className="max-w-7xl mx-auto px-4 py-8">

<div className="mb-6 flex items-end justify-between gap-4">
<div>
<p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8eb69b]">Shop by Category</p>
<h2 className="mt-2 text-3xl font-extrabold text-[#163832]">
Find essentials by care need
</h2>
</div>
<Link to="/medicines" className="rounded-full border border-[#2f5348] bg-[linear-gradient(135deg,rgba(11,43,38,0.88)_0%,rgba(22,56,50,0.82)_100%)] px-4 py-2 text-sm font-semibold text-[#dfe9c9] shadow-sm transition hover:border-[#8eb69b] hover:bg-[#163832]">
View full catalogue
</Link>
</div>

<div className="grid gap-5 md:grid-cols-3 xl:grid-cols-4">

{categories.map((cat)=>(

<Link
key={cat.name}
to={`/medicines?search=${encodeURIComponent(cat.name)}`}
className={`category-card group relative overflow-hidden rounded-[24px] border border-[#7ca896]/34 bg-gradient-to-br ${cat.accent} p-5 shadow-[0_12px_28px_rgba(35,83,71,0.10)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_22px_44px_rgba(35,83,71,0.16)]`}
>
<div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02)_0%,rgba(5,31,32,0.18)_100%)]" />
<div className="absolute right-0 top-0 h-20 w-20 rounded-full bg-[#edf4e8]/28 blur-2xl" />
<div className="absolute bottom-0 left-0 h-24 w-24 rounded-full bg-[#8eb69b]/18 blur-3xl" />
<div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${cat.iconBg} ${cat.iconColor} shadow-sm transition group-hover:scale-105`}>
<cat.icon size={20}/>
</div>

<p className="relative mt-4 font-bold text-[#eef7ea] drop-shadow-[0_2px_10px_rgba(5,31,32,0.25)]">{cat.name}</p>
<p className="relative mt-1 text-sm leading-6 text-[#d9e8dc]">Explore popular options and trusted alternatives.</p>
<div className="mt-5 flex items-center justify-between">
<span className="relative text-xs font-semibold uppercase tracking-[0.18em] text-[#d9e8dc]">Explore</span>
<span className="relative text-sm font-semibold text-[#f1f8ec] transition group-hover:translate-x-1">View</span>
</div>

</Link>

))}

</div>

</section>

)

}

export default CategorySection

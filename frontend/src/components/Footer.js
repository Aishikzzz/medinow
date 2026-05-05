import React from "react"
import { Link } from "react-router-dom"

function Footer(){

return(

<footer className="mt-16 border-t border-[#dde2cd] bg-[linear-gradient(180deg,#fbfaf4_0%,#f0ecdf_100%)]">

<div className="max-w-7xl mx-auto grid gap-8 px-4 py-12 md:grid-cols-[1.25fr_0.75fr_0.75fr_0.75fr]">
<div>
<p className="text-2xl font-extrabold text-slate-900">Medi<span className="text-[#667342]">Now</span></p>
<p className="mt-4 max-w-md text-sm leading-7 text-slate-600">
Professional online pharmacy experience with AI guidance, trusted medicine information, emergency ordering and clean order tracking.
</p>
</div>

<div>
<p className="font-bold text-slate-900">Shop</p>
<div className="mt-4 space-y-3 text-sm text-slate-600">
<Link to="/medicines">Medicines</Link>
<br/>
<Link to="/cart">Cart</Link>
<br/>
<Link to="/orders">Orders</Link>
</div>
</div>

<div>
<p className="font-bold text-slate-900">Account</p>
<div className="mt-4 space-y-3 text-sm text-slate-600">
<Link to="/login">Login</Link>
<br/>
<Link to="/register">Register</Link>
<br/>
<Link to="/account">My Account</Link>
</div>
</div>

<div>
<p className="font-bold text-slate-900">Support</p>
<div className="mt-4 space-y-3 text-sm text-slate-600">
<p>24/7 emergency partner network</p>
<p>AI pharmacist quick guidance</p>
<p>Fast doorstep delivery</p>
</div>
</div>
</div>

<div className="border-t border-[#e6e2d3] px-4 py-5 text-center text-sm text-slate-500">
Copyright 2026 MediNow. Built for reliable pharmacy ordering.
</div>

</footer>

)

}

export default Footer

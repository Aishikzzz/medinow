import React from "react"

const reviews = [
  {
    quote: "The app feels premium and the emergency order reached before my local store even answered the phone.",
    name: "Aishika Dutta",
    role: "Working professional"
  },
  {
    quote: "I liked seeing generic alternatives and price differences before ordering. It feels much more trustworthy.",
    name: "Riyanshi Chatterjee",
    role: "Parent of two"
  },
  {
    quote: "The AI pharmacist helped me understand which allergy tablet to check before I bought it.",
    name: "Aryan Bhowmick",
    role: "University student"
  }
]

function ReviewSection(){

return(

<section className="max-w-7xl mx-auto px-4 py-14">

<div className="mb-6">
<p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#6a907f]">Customer Trust</p>
<h2 className="mt-2 text-3xl font-extrabold text-[#163832]">
Why people keep coming back
</h2>
</div>

<div className="grid gap-6 md:grid-cols-3">

{reviews.map((review, index) => (
<div key={review.name} className={`soft-rise rounded-[26px] border border-[#c3dacb] p-7 shadow-[0_14px_30px_rgba(35,83,71,0.12)] ${index === 0 ? "bg-[linear-gradient(135deg,#edf4e8_0%,#d6e6d4_72%)]" : index === 1 ? "bg-[linear-gradient(135deg,#e7f0e3_0%,#cfe2d2_72%)]" : "bg-[linear-gradient(135deg,#eef3e7_0%,#dce9d8_72%)]"}`}>
<p className="text-4xl font-extrabold text-[#8cb29d]">"</p>
<p className="-mt-2 text-[15px] leading-7 text-[#557668]">{review.quote}</p>
<div className="mt-6 border-t border-[#c8ddd0] pt-5">
<h4 className="font-bold text-[#163832]">{review.name}</h4>
<p className="text-sm text-[#688879]">{review.role}</p>
</div>
</div>
))}

</div>

</section>

)

}

export default ReviewSection

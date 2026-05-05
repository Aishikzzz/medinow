import React from "react"
import { promoOffers } from "../utils/orders"

function OfferShowcase() {
return (
<section className="max-w-7xl mx-auto px-4 pt-12">
  <div className="relative overflow-hidden rounded-[36px] border border-[#29443a] bg-[linear-gradient(135deg,#051f20_0%,#0b2b26_34%,#163832_66%,#235347_100%)] px-6 py-10 text-white shadow-[0_35px_90px_rgba(5,31,32,0.30)] md:px-8 lg:px-10">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.14),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(142,182,155,0.18),transparent_25%)]" />
    <div className="absolute left-8 right-8 top-8 hidden h-[2px] bg-white/20 md:block" />

    <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <div className="vfx-badge glow-pill inline-flex items-center gap-3 rounded-full border border-[#8eb69b]/40 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-[#e4f0e2] backdrop-blur">
          Limited period savings
        </div>
        <h2 className="mt-5 max-w-xl text-3xl font-extrabold leading-tight md:text-5xl">
          Hanging offers that feel loud, premium and impossible to miss.
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-100/90 md:text-base">
          Big pharmacy savings, cleaner presentation and clearer pricing. We redesigned the promo area so every offer reads fast, looks premium and feels like a real suspended sale installation.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-[24px] border border-white/15 bg-white/10 px-5 py-4 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c6dfc3]">Offer window</p>
          <p className="mt-2 text-2xl font-extrabold">Today Only</p>
          <p className="mt-1 text-sm text-slate-100/85">Auto-applied at cart and checkout.</p>
        </div>
        <div className="rounded-[24px] border border-[#d3dcc0]/40 bg-[linear-gradient(135deg,#edf2dd_0%,#dfe9c9_100%)] px-5 py-4 text-[#2f3824] shadow-xl shadow-[#051f20]/20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#667342]">First order perk</p>
          <p className="mt-2 text-2xl font-extrabold">Free Shipping</p>
          <p className="mt-1 text-sm text-[#5e6651]">Shown clearly before the customer pays.</p>
        </div>
      </div>
    </div>

    <div className="relative mt-12 grid gap-x-5 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
      {promoOffers.map((offer, index) => (
        <article
          key={offer.id}
          className={`offer-tag offer-pin relative rounded-[28px] border px-5 pb-6 pt-7 shadow-[0_22px_40px_rgba(16,38,49,0.18)] ${
            index === 0
              ? "border-[#dce3c7] bg-[linear-gradient(135deg,#fbfaf1_0%,#eef2dd_100%)] text-[#2f3824]"
              : index === 1
                ? "border-[#cad7c0] bg-[linear-gradient(135deg,#f3f6e8_0%,#ebf1dc_100%)] text-[#2f3824]"
                : index === 2
                  ? "border-[#d3dcc8] bg-[linear-gradient(135deg,#eef3e1_0%,#e2ead5_100%)] text-[#2f3824]"
                  : "border-[#d9dfcb] bg-[linear-gradient(135deg,#f7f4ea_0%,#ece6d9_100%)] text-[#2f3824]"
          } ${index % 2 === 0 ? "md:rotate-[-2deg]" : "md:rotate-[2deg]"}`}
        >
          <div className="absolute left-1/2 top-0 h-14 w-[3px] -translate-x-1/2 -translate-y-14 rounded-full bg-gradient-to-b from-white/70 to-[#8eb69b]" />
          <div className="absolute left-1/2 top-0 h-5 w-5 -translate-x-1/2 -translate-y-[66px] rounded-full border-4 border-[#e7ecda] bg-[#667342] shadow-[0_8px_18px_rgba(5,31,32,0.18)]" />
          <div className="vfx-badge absolute right-4 top-4 rounded-full bg-[#163832] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-white">
            Live
          </div>
          <p className="pr-14 text-xs font-semibold uppercase tracking-[0.24em] text-[#65715a]">Offer badge</p>
          <h3 className="mt-3 text-xl font-extrabold leading-7">{offer.label}</h3>
          <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-600">{offer.detail}</p>
          <div className="mt-5 flex items-center justify-between rounded-[18px] bg-[#163832]/[0.05] px-4 py-3">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#65715a]">Auto applied</span>
            <span className="text-sm font-bold text-[#163832]">At checkout</span>
          </div>
        </article>
      ))}
    </div>
  </div>
</section>
)
}

export default OfferShowcase

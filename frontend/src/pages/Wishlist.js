import React from "react"
import { Link, useNavigate } from "react-router-dom"

function Wishlist({ wishlistItems, toggleWishlist, startCheckout, addToCart }) {
  const navigate = useNavigate()

  const handleBuyNow = (item) => {
    startCheckout([{ ...item, quantity: 1 }], "wishlist")
    navigate("/checkout")
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-[#5a7d6f]">Saved for later</p>
          <h2 className="mt-2 text-3xl font-bold text-[#163832]">Your Wishlist</h2>
        </div>
        <Link className="rounded-2xl border border-[#b6d3c0] bg-[#eef5ea] px-4 py-2 font-semibold text-[#234438]" to="/medicines">
          Browse more medicines
        </Link>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="rounded-[24px] border border-[#b6d3c0] bg-[linear-gradient(135deg,rgba(233,240,225,0.92)_0%,rgba(207,227,212,0.82)_100%)] p-6 shadow">
          <p className="text-[#234438]">No wishlist items yet. Save products you want to buy later.</p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {wishlistItems.map((item) => (
            <div key={item._id} className="rounded-[24px] border border-[#b6d3c0] bg-[linear-gradient(135deg,rgba(233,240,225,0.92)_0%,rgba(207,227,212,0.84)_100%)] p-5 shadow-[0_14px_30px_rgba(35,83,71,0.10)]">
              <div className="flex gap-4">
                <img src={item.image} alt={item.name} className="h-24 w-24 rounded-2xl object-cover" />
                <div className="min-w-0 flex-1">
                  <Link to={`/medicines/${item.slug || item._id}`} className="block truncate text-lg font-bold text-[#163832]">
                    {item.name}
                  </Link>
                  <p className="mt-1 text-sm text-[#5a7d6f]">{item.category}</p>
                  <p className="mt-2 font-semibold text-[#234438]">Rs. {item.price}</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-6 text-[#557668]">{item.shortDescription}</p>

              <div className="mt-5 flex flex-wrap gap-3">
                <button className="rounded-2xl bg-[linear-gradient(135deg,#7db09a_0%,#5f8a79_100%)] px-4 py-3 font-semibold text-[#08221e]" onClick={() => addToCart?.(item)}>
                  Add to Cart
                </button>
                <button className="rounded-2xl border border-[#7ca896] bg-[#eef5ea] px-4 py-3 font-semibold text-[#234438]" onClick={() => handleBuyNow(item)}>
                  Buy Now
                </button>
                <button className="rounded-2xl border border-[#c8ddd0] bg-white/55 px-4 py-3 font-semibold text-[#5a7d6f]" onClick={() => toggleWishlist?.(item)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Wishlist

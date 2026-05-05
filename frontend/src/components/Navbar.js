import React, { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { FaBars, FaHeart, FaShoppingCart, FaSearch, FaTimes, FaUserCircle } from "react-icons/fa"

function Navbar({ cartCount, orderCount, wishlistCount, currentUser, logoutUser }){
const [searchText, setSearchText] = useState("")
const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
const navigate = useNavigate()
const location = useLocation()

const handleSearchSubmit = (e) => {
e.preventDefault()

const trimmedSearch = searchText.trim()

if (trimmedSearch) {
  navigate(`/medicines?search=${encodeURIComponent(trimmedSearch)}`)
  setMobileMenuOpen(false)
  return
}

navigate("/medicines")
setMobileMenuOpen(false)
}

const handleLogout = () => {
logoutUser?.()
setMobileMenuOpen(false)
navigate("/")
}

const navLinkClass = (path) =>
location.pathname === path
  ? "nav-tab nav-tab--active inline-flex whitespace-nowrap rounded-full border border-[#7aa792]/45 bg-[linear-gradient(135deg,rgba(142,182,155,0.55)_0%,rgba(184,214,193,0.42)_100%)] px-4 py-1.5 font-semibold text-[#163832] shadow-[0_8px_18px_rgba(35,83,71,0.10)]"
  : "nav-tab inline-flex whitespace-nowrap rounded-full px-4 py-1.5 font-medium text-[#234438] transition hover:bg-[#cfe3d4]/70 hover:text-[#102e28]"

return(

<header className="sticky top-0 z-30 border-b border-[#b6d3c0] bg-[linear-gradient(135deg,rgba(217,232,220,0.96)_0%,rgba(199,222,205,0.94)_52%,rgba(232,240,225,0.92)_100%)] backdrop-blur-xl shadow-[0_16px_32px_rgba(35,83,71,0.10)]">
<div className="h-1 bg-[linear-gradient(90deg,#051f20_0%,#163832_38%,#235347_72%,#8eb69b_100%)]"></div>

<div className="max-w-7xl mx-auto px-4 py-3">
  <div className="flex items-center justify-between gap-4">
    <div className="flex items-center gap-4">
      <Link to="/" className="text-2xl font-extrabold tracking-tight text-[#102e28]">
        Medi<span className="text-[#8eb69b]">Now</span>
      </Link>
      <span className="vfx-badge glow-pill hidden whitespace-nowrap rounded-full border border-[#b9d5c3] bg-[linear-gradient(135deg,rgba(207,227,212,0.66)_0%,rgba(233,240,225,0.8)_100%)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#37584a] xl:inline-flex">
        Safe care store
      </span>
    </div>

    <form onSubmit={handleSearchSubmit} className="hidden lg:block lg:w-[36%]">
      <label className="sr-only" htmlFor="navbar-search">Search medicines</label>
      <div className="floating-search glass-card flex overflow-hidden rounded-[20px] border border-[#b6d3c0] bg-[linear-gradient(135deg,rgba(233,240,225,0.88)_0%,rgba(207,227,212,0.72)_100%)] shadow-[0_10px_26px_rgba(35,83,71,0.10)]">
        <input
          id="navbar-search"
          type="text"
          placeholder="Search medicine, condition or composition"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="w-full bg-transparent px-4 py-2.5 text-[#163832] outline-none placeholder:text-[#648777]"
        />
        <button type="submit" className="px-4 text-[#3a6b5d] transition hover:text-[#163832]" aria-label="Search medicines">
          <FaSearch size={18}/>
        </button>
      </div>
    </form>

    <nav className="hidden items-center gap-1.5 lg:flex">
      <Link className={navLinkClass("/")} to="/">Home</Link>
      <Link className={navLinkClass("/medicines")} to="/medicines">Medicines</Link>
      <Link className={navLinkClass("/ambulance")} to="/ambulance">Ambulance</Link>
      <Link className={navLinkClass("/orders")} to="/orders">
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <span>Orders</span>
          {orderCount ? <span>({orderCount})</span> : null}
        </span>
      </Link>
      <Link className={navLinkClass("/wishlist")} to="/wishlist">
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <FaHeart size={16}/>
          <span>{wishlistCount}</span>
        </span>
      </Link>
      <Link className={navLinkClass("/cart")} to="/cart">
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <FaShoppingCart size={17}/>
          <span>{cartCount}</span>
        </span>
      </Link>

      {currentUser ? (
        <>
          <Link className={navLinkClass("/account")} to="/account">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <FaUserCircle size={18}/>
              <span>My Account</span>
            </span>
          </Link>
          <button className="rounded-full border border-[#b6d3c0] bg-[linear-gradient(135deg,rgba(233,240,225,0.9)_0%,rgba(207,227,212,0.78)_100%)] px-4 py-1.5 font-medium text-[#234438] transition hover:border-[#8eb69b] hover:bg-[#d8e8d5]" onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <Link className={navLinkClass("/login")} to="/login">Login</Link>
      )}
    </nav>

    <button
      type="button"
      className="inline-flex items-center justify-center rounded-2xl border border-[#b6d3c0] bg-[linear-gradient(135deg,rgba(233,240,225,0.92)_0%,rgba(207,227,212,0.76)_100%)] p-2.5 text-[#234438] lg:hidden"
      onClick={() => setMobileMenuOpen((current) => !current)}
      aria-label="Toggle menu"
    >
      {mobileMenuOpen ? <FaTimes size={18}/> : <FaBars size={18}/>}
    </button>
  </div>

  <div className="mt-4 lg:hidden">
    <form onSubmit={handleSearchSubmit}>
      <label className="sr-only" htmlFor="navbar-search-mobile">Search medicines</label>
      <div className="floating-search glass-card flex overflow-hidden rounded-[22px] border border-[#b6d3c0] bg-[linear-gradient(135deg,rgba(233,240,225,0.88)_0%,rgba(207,227,212,0.72)_100%)] shadow-[0_10px_26px_rgba(35,83,71,0.10)]">
        <input
          id="navbar-search-mobile"
          type="text"
          placeholder="Search medicine, condition or composition"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="w-full bg-transparent px-4 py-3 text-[#163832] outline-none placeholder:text-[#648777]"
        />
        <button type="submit" className="px-4 text-[#3a6b5d] transition hover:text-[#163832]" aria-label="Search medicines">
          <FaSearch size={18}/>
        </button>
      </div>
    </form>
  </div>

  {mobileMenuOpen ? (
    <div className="mt-4 rounded-[24px] border border-[#b6d3c0] bg-[linear-gradient(135deg,rgba(233,240,225,0.96)_0%,rgba(207,227,212,0.9)_100%)] p-4 shadow-[0_20px_40px_rgba(35,83,71,0.12)] lg:hidden">
      <div className="grid gap-2">
        <Link className={navLinkClass("/")} to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
        <Link className={navLinkClass("/medicines")} to="/medicines" onClick={() => setMobileMenuOpen(false)}>Medicines</Link>
        <Link className={navLinkClass("/ambulance")} to="/ambulance" onClick={() => setMobileMenuOpen(false)}>Ambulance</Link>
        <Link className={navLinkClass("/orders")} to="/orders" onClick={() => setMobileMenuOpen(false)}>Orders {orderCount ? `(${orderCount})` : ""}</Link>
        <Link className={navLinkClass("/wishlist")} to="/wishlist" onClick={() => setMobileMenuOpen(false)}>Wishlist ({wishlistCount})</Link>
        <Link className={navLinkClass("/cart")} to="/cart" onClick={() => setMobileMenuOpen(false)}>Cart ({cartCount})</Link>
        {currentUser ? (
          <>
            <Link className={navLinkClass("/account")} to="/account" onClick={() => setMobileMenuOpen(false)}>My Account</Link>
            <button className="rounded-full border border-[#b6d3c0] bg-[linear-gradient(135deg,rgba(233,240,225,0.9)_0%,rgba(207,227,212,0.78)_100%)] px-4 py-2 text-left font-medium text-[#234438]" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link className={navLinkClass("/login")} to="/login" onClick={() => setMobileMenuOpen(false)}>Login</Link>
        )}
      </div>
    </div>
  ) : null}
</div>
</header>

)

}

export default Navbar

import React, { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"

function Register({ registerUser, currentUser }) {
const [form, setForm] = useState({ name: "", email: "", password: "" })
const [message, setMessage] = useState("")
const [error, setError] = useState("")
const navigate = useNavigate()

useEffect(() => {
  if (currentUser) {
    navigate("/account")
  }
}, [currentUser, navigate])

const handleSubmit = () => {
  const result = registerUser?.(form)

  if (!result?.ok) {
    setError(result?.message || "Could not create account.")
    setMessage("")
    return
  }

  setError("")
  setMessage("Congrats! Your account has been created successfully.")

  window.setTimeout(() => {
    navigate("/account")
  }, 1200)
}

return (
<div className="max-w-md mx-auto px-4 py-12">
<div className="rounded-[24px] border border-[#2f5348] bg-[linear-gradient(135deg,rgba(11,43,38,0.88)_0%,rgba(22,56,50,0.84)_100%)] p-6 text-white shadow-xl backdrop-blur-xl">
  <h2 className="mb-6 bg-[linear-gradient(135deg,#eef7ea_0%,#b8d8c6_100%)] bg-clip-text text-3xl font-bold text-transparent drop-shadow-[0_2px_10px_rgba(5,31,32,0.18)]">Create Account</h2>

  {message ? <p className="mb-4 rounded bg-[#dfe9c9] p-3 text-[#163832]">{message}</p> : null}
  {error ? <p className="mb-4 rounded bg-[#f6eadc] p-3 text-[#6c5d3e]">{error}</p> : null}

  <div className="space-y-4">
    <input
      type="text"
      placeholder="Full name"
      className="w-full rounded-2xl border border-[#8eb69b]/35 bg-white/10 p-3 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] placeholder:text-[#dfe9c9]"
      value={form.name}
      onChange={(e) => setForm({ ...form, name: e.target.value })}
    />
    <input
      type="email"
      placeholder="Email address"
      className="w-full rounded-2xl border border-[#8eb69b]/35 bg-white/10 p-3 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] placeholder:text-[#dfe9c9]"
      value={form.email}
      onChange={(e) => setForm({ ...form, email: e.target.value })}
    />
    <input
      type="password"
      placeholder="Password"
      className="w-full rounded-2xl border border-[#8eb69b]/35 bg-white/10 p-3 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] placeholder:text-[#dfe9c9]"
      value={form.password}
      onChange={(e) => setForm({ ...form, password: e.target.value })}
    />
    <button type="button" className="w-full rounded-2xl bg-[linear-gradient(135deg,#8eb69b_0%,#dfe9c9_100%)] px-4 py-3 font-semibold text-[#051f20]" onClick={handleSubmit}>
      Register
    </button>
  </div>

  <p className="mt-4 text-sm text-[#dfe9c9]">
    Already have an account? <Link className="font-semibold text-[#eef2dd]" to="/login">Login</Link>
  </p>
</div>
</div>
)
}

export default Register

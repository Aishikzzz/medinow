import React, { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"

function Login({ loginUser, currentUser }) {
const [form, setForm] = useState({ email: "", password: "" })
const [message, setMessage] = useState("")
const [error, setError] = useState("")
const navigate = useNavigate()

useEffect(() => {
  if (currentUser) {
    navigate("/account")
  }
}, [currentUser, navigate])

const handleSubmit = () => {
  const result = loginUser?.(form)

  if (!result?.ok) {
    setError(result?.message || "Could not log in.")
    setMessage("")
    return
  }

  setError("")
  setMessage(`Welcome back, ${result.user.name}. You are now logged in.`)

  window.setTimeout(() => {
    navigate("/account")
  }, 1000)
}

return (
<div className="max-w-md mx-auto px-4 py-12">
<div className="rounded-[24px] border border-[#2f5348] bg-[linear-gradient(135deg,rgba(11,43,38,0.88)_0%,rgba(22,56,50,0.84)_100%)] p-6 text-white shadow-xl backdrop-blur-xl">
  <h2 className="mb-6 bg-[linear-gradient(135deg,#eef7ea_0%,#b8d8c6_100%)] bg-clip-text text-3xl font-bold text-transparent drop-shadow-[0_2px_10px_rgba(5,31,32,0.18)]">Login</h2>

  {message ? <p className="mb-4 rounded bg-[#dfe9c9] p-3 text-[#163832]">{message}</p> : null}
  {error ? <p className="mb-4 rounded bg-[#f6eadc] p-3 text-[#6c5d3e]">{error}</p> : null}

  <div className="space-y-4">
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
      Login
    </button>
  </div>

  <p className="mt-4 text-sm text-[#dfe9c9]">
    New here? <Link className="font-semibold text-[#eef2dd]" to="/register">Create an account</Link>
  </p>
</div>
</div>
)
}

export default Login

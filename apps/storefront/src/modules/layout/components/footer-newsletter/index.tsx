"use client"

import { useState, useEffect } from "react"

export default function FooterNewsletter() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem("sasa_vip_subscriber")
      if (saved) {
        setIsSubscribed(true)
      }
    } catch {
      // Ignored
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes("@")) return

    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setIsSubscribed(true)
      try {
        localStorage.setItem("sasa_vip_subscriber", email)
      } catch {
        // Ignored
      }
    }, 600)
  }

  if (isSubscribed) {
    return (
      <div className="mb-6 p-3.5 bg-white/5 border border-[#cda434]/40 rounded-sm max-w-sm animate-fadeIn">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full bg-[#cda434]" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#cda434]">
            Welcome to the VIP Circle
          </span>
        </div>
        <p className="text-[11px] text-gray-300 font-light leading-relaxed">
          Use exclusive code <span className="font-mono font-bold text-white bg-black/40 px-1.5 py-0.5 rounded border border-[#cda434]/30">WELCOME10</span> for 10% off your order.
        </p>
      </div>
    )
  }

  return (
    <div className="mb-6">
      <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-gray-300 block mb-2">
        Join the VIP Circle
      </span>
      <form onSubmit={handleSubmit} className="flex items-center gap-2 max-w-sm">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="flex-1 py-2.5 px-3 text-xs bg-white/5 border border-white/15 text-white placeholder-gray-500 rounded-sm outline-none focus:border-[#cda434] transition-colors"
          required
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2.5 bg-white text-black hover:bg-[#cda434] hover:text-white transition-colors text-[10px] font-bold uppercase tracking-[0.15em] rounded-sm shrink-0 disabled:opacity-50"
        >
          {loading ? "Joining..." : "Join"}
        </button>
      </form>
    </div>
  )
}

"use client"

import { useEffect, useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { confirmEmailVerification } from "@lib/data/customer"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Check, X } from "lucide-react"

type VerificationState = "verifying" | "success" | "error"

const VerifyAccount = () => {
  const searchParams = useSearchParams()
  const token = searchParams.get("token")
  const [state, setState] = useState<VerificationState>("verifying")
  const confirmed = useRef(false)

  useEffect(() => {
    if (confirmed.current) {
      return
    }
    confirmed.current = true

    if (!token) {
      setState("error")
      return
    }

    confirmEmailVerification(token).then(({ success }) =>
      setState(success ? "success" : "error")
    )
  }, [token])

  return (
    <div
      className="max-w-md w-full bg-[#faf9f7] border border-neutral-200/80 rounded-2xl p-8 sm:p-10 shadow-xs flex flex-col items-center text-center"
      data-testid="verify-account-page"
    >
      {/* Badge */}
      <div className="inline-flex items-center gap-1.5 mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#cda434]">
          Member Verification
        </span>
      </div>

      <h1 
        className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-neutral-950 mb-3"
        style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
      >
        Email Verification
      </h1>

      {state === "verifying" && (
        <div className="py-8 flex flex-col items-center gap-3">
          <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin" />
          <p className="text-xs text-neutral-600 font-light">
            Confirming your atelier credentials...
          </p>
        </div>
      )}

      {state === "success" && (
        <div className="flex flex-col items-center gap-y-4 animate-in fade-in duration-300">
          <div className="w-12 h-12 rounded-full bg-emerald-100/80 text-emerald-700 flex items-center justify-center">
            <Check className="w-6 h-6 stroke-[2.5]" />
          </div>
          <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed max-w-xs">
            Your email has been verified. Welcome to our private circle of patrons.
          </p>
          <LocalizedClientLink
            href="/account"
            className="mt-4 px-6 py-3 bg-black text-white hover:bg-[#cda434] transition-colors rounded-sm text-xs font-semibold uppercase tracking-wider"
          >
            Enter Member Lounge
          </LocalizedClientLink>
        </div>
      )}

      {state === "error" && (
        <div className="flex flex-col items-center gap-y-4 animate-in fade-in duration-300">
          <div className="w-12 h-12 rounded-full bg-rose-100/80 text-rose-700 flex items-center justify-center">
            <X className="w-6 h-6 stroke-[2.5]" />
          </div>
          <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed max-w-xs">
            This verification link is invalid or has already expired. Sign in to your account to request a fresh token.
          </p>
          <LocalizedClientLink
            href="/account"
            className="mt-4 px-6 py-3 bg-black text-white hover:bg-[#cda434] transition-colors rounded-sm text-xs font-semibold uppercase tracking-wider"
          >
            Go to Sign In
          </LocalizedClientLink>
        </div>
      )}
    </div>
  )
}

export default VerifyAccount

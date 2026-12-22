import LocalizedClientLink from "@modules/common/components/localized-client-link"

const SignInPrompt = () => {
  return (
    <div className="bg-[#faf9f7] border border-[#cda434]/30 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-full bg-white border border-[#cda434]/40 flex items-center justify-center text-[#cda434] flex-shrink-0 mt-0.5">
          <svg
            className="w-4 h-4 stroke-current"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#cda434] block mb-0.5">
            Member Access
          </span>
          <h2
            className="text-sm font-bold uppercase tracking-wider text-black"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
          >
            Already have an account?
          </h2>
          <p className="text-xs text-gray-500 font-light mt-0.5">
            Sign in to access your saved addresses, order history, and seamless checkout.
          </p>
        </div>
      </div>

      <div className="flex-shrink-0 sm:self-center">
        <LocalizedClientLink href="/account">
          <button
            className="w-full sm:w-auto px-5 py-2.5 rounded-md border border-gray-900 bg-white text-black text-xs font-semibold uppercase tracking-wider hover:bg-black hover:text-white transition-all shadow-xs"
            data-testid="sign-in-button"
          >
            Sign In
          </button>
        </LocalizedClientLink>
      </div>
    </div>
  )
}

export default SignInPrompt

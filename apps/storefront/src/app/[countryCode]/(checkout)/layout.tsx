import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { BRAND } from "@lib/constants/brand"
import { Sparkles, MessageCircle } from "lucide-react"

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const whatsappUrl = `https://wa.me/${BRAND.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Hello Sasa by Sakshi! I have an inquiry about my checkout order.")}`

  return (
    <div className="w-full bg-[#fdfcfb] min-h-screen flex flex-col justify-between text-neutral-900 selection:bg-[#cda434]/20">
      {/* Checkout Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200/70 transition-shadow">
        <nav className="flex h-16 sm:h-20 items-center content-container justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back to Cart */}
          <LocalizedClientLink
            href="/cart"
            className="group flex items-center gap-x-2 text-xs uppercase tracking-wider font-semibold text-neutral-600 hover:text-black transition-colors flex-1 basis-0"
            data-testid="back-to-cart-link"
          >
            <svg
              className="w-4 h-4 transition-transform group-hover:-translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            <span className="hidden sm:inline">Return to Cart</span>
            <span className="sm:hidden">Cart</span>
          </LocalizedClientLink>

          {/* Sasa by Sakshi Brand Logo */}
          <LocalizedClientLink
            href="/"
            className="flex flex-col items-center group text-center select-none"
            data-testid="store-link"
          >
            <span
              className="text-2xl sm:text-[28px] font-black tracking-tight text-neutral-950 group-hover:opacity-85 transition-opacity leading-none"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              SASA
            </span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-[#cda434] font-semibold mt-1">
              By Sakshi
            </span>
          </LocalizedClientLink>

          {/* Secure Checkout Seal */}
          <div className="flex items-center justify-end gap-x-2 text-neutral-500 flex-1 basis-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-medium tracking-wide">
              <svg
                className="w-3 h-3 text-emerald-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
              <span className="hidden sm:inline">256-Bit SSL Secure</span>
              <span className="sm:hidden">Secure</span>
            </span>
          </div>
        </nav>
      </header>

      {/* Main Checkout Content */}
      <main className="relative flex-1" data-testid="checkout-container">
        {children}
      </main>

      {/* Luxury Minimalist Checkout Footer */}
      <footer className="w-full border-t border-neutral-200/80 bg-white py-8 text-neutral-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
            {/* Copyright & Artisanal Note */}
            <div className="flex items-center gap-2 text-center md:text-left">
              <Sparkles className="w-3.5 h-3.5 text-[#cda434] shrink-0" />
              <span className="text-neutral-500">
                © {new Date().getFullYear()} <strong className="text-neutral-800 font-semibold">Sasa by Sakshi</strong>. Handcrafted in Nepal.
              </span>
            </div>

            {/* Assistance & Policies */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-neutral-600 font-medium">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                <span>WhatsApp Concierge</span>
              </a>
              <LocalizedClientLink
                href="/help/shipping"
                className="hover:text-black transition-colors"
              >
                Delivery Information
              </LocalizedClientLink>
              <LocalizedClientLink
                href="/help/returns"
                className="hover:text-black transition-colors"
              >
                Exchange & Returns
              </LocalizedClientLink>
              <LocalizedClientLink
                href="/privacy"
                className="hover:text-black transition-colors"
              >
                Privacy
              </LocalizedClientLink>
              <LocalizedClientLink
                href="/terms"
                className="hover:text-black transition-colors"
              >
                Terms
              </LocalizedClientLink>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

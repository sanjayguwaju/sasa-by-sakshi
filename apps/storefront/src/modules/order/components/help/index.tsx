import LocalizedClientLink from "@modules/common/components/localized-client-link"
import React from "react"
import { BRAND } from "@lib/constants/brand"

const Help = () => {
  return (
    <div className="mt-8 pt-8 border-t border-gray-200/80">
      <div className="bg-[#faf9f7] border border-gray-200/80 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#cda434]">
                Atelier Concierge
              </span>
            </div>
            <h3
              className="text-lg sm:text-xl font-bold uppercase tracking-tight text-black mb-2"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              Need Assistance With Your Order?
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 font-light max-w-lg leading-relaxed">
              Our Kathmandu atelier team is available Sunday through Friday to assist with sizing verifications, courier dispatch timing, and custom requests.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href={`https://wa.me/${BRAND.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Namaste, I need assistance with my Sasa by Sakshi order.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#25D366] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#20ba59] transition-all shadow-sm"
            >
              <svg
                className="w-4 h-4 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M17.472 14.382c-.301-.15-1.78-.879-2.056-.98-.275-.1-.475-.15-.675.15-.2.3-.775.98-.95 1.18-.175.2-.35.225-.65.075-.3-.15-1.267-.467-2.414-1.49-1.146-1.023-1.92-2.288-2.146-2.675-.225-.388-.024-.598.126-.747.135-.134.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525s-.675-1.625-.925-2.225c-.244-.585-.492-.505-.675-.515-.175-.01-.375-.01-.575-.01s-.525.075-.8.375c-.275.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.115 3.23 5.124 4.53 3.01 1.3 3.01.867 3.56.812.55-.055 1.78-.727 2.03-1.43.25-.703.25-1.305.175-1.43-.075-.125-.275-.2-.575-.35z" />
                <path d="M12.004 0C5.372 0 0 5.373 0 12c0 2.115.553 4.103 1.523 5.836L.068 23.513l5.883-1.437A11.94 11.94 0 0012.004 24c6.627 0 12-5.373 12-12s-5.373-12-12-12zm0 21.905a9.88 9.88 0 01-5.04-1.385l-.362-.215-3.743.914.996-3.649-.236-.376A9.887 9.887 0 012.096 12c0-5.464 4.44-9.905 9.908-9.905 5.468 0 9.908 4.441 9.908 9.905 0 5.465-4.44 9.905-9.908 9.905z" />
              </svg>
              Chat on WhatsApp
            </a>

            <LocalizedClientLink
              href="/customer-service"
              className="inline-flex items-center justify-center px-5 py-3 rounded-md border border-gray-300 text-black text-xs font-semibold uppercase tracking-wider hover:bg-white hover:border-black transition-all text-center"
            >
              Customer Care
            </LocalizedClientLink>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-gray-200/60 flex flex-wrap items-center gap-6 text-xs text-gray-500">
          <LocalizedClientLink
            href="/help/shipping"
            className="hover:text-black transition-colors underline-offset-4 hover:underline"
          >
            Shipping Policy & Timelines
          </LocalizedClientLink>
          <span>•</span>
          <LocalizedClientLink
            href="/help/returns"
            className="hover:text-black transition-colors underline-offset-4 hover:underline"
          >
            Returns & Exchanges
          </LocalizedClientLink>
          <span>•</span>
          <LocalizedClientLink
            href="/help/sizing"
            className="hover:text-black transition-colors underline-offset-4 hover:underline"
          >
            Sizing Guide
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  )
}

export default Help

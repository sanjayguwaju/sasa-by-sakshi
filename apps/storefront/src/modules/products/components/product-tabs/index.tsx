"use client"

import { useState } from "react"
import { HttpTypes } from "@medusajs/types"
import { BRAND } from "@lib/constants/brand"

type ProductTabsProps = {
  product: HttpTypes.StoreProduct
}

const ProductTabs = ({ product }: ProductTabsProps) => {
  const [activeTab, setActiveTab] = useState<"details" | "shipping" | "alterations">("details")

  return (
    <div className="w-full flex flex-col border-t border-neutral-200 mt-8 pt-6">
      {/* Tabs Header */}
      <div className="flex items-center justify-center gap-x-6 sm:gap-x-12 border-b border-neutral-200 pb-px">
        <button
          onClick={() => setActiveTab("details")}
          className={`text-xs sm:text-sm font-semibold tracking-wider uppercase pb-3 border-b-2 transition-all duration-200 ${
            activeTab === "details"
              ? "border-[#cda434] text-black"
              : "border-transparent text-neutral-400 hover:text-black"
          }`}
        >
          Fabric & Details
        </button>
        <button
          onClick={() => setActiveTab("shipping")}
          className={`text-xs sm:text-sm font-semibold tracking-wider uppercase pb-3 border-b-2 transition-all duration-200 ${
            activeTab === "shipping"
              ? "border-[#cda434] text-black"
              : "border-transparent text-neutral-400 hover:text-black"
          }`}
        >
          Shipping & Delivery
        </button>
        <button
          onClick={() => setActiveTab("alterations")}
          className={`text-xs sm:text-sm font-semibold tracking-wider uppercase pb-3 border-b-2 transition-all duration-200 ${
            activeTab === "alterations"
              ? "border-[#cda434] text-black"
              : "border-transparent text-neutral-400 hover:text-black"
          }`}
        >
          Fitting & Exchanges
        </button>
      </div>

      {/* Tabs Content */}
      <div className="py-8">
        {activeTab === "details" && <DetailsTab product={product} />}
        {activeTab === "shipping" && <ShippingTab />}
        {activeTab === "alterations" && <AlterationsTab productTitle={product.title} />}
      </div>
    </div>
  )
}

const DetailsTab = ({ product }: { product: HttpTypes.StoreProduct }) => {
  return (
    <div className="flex flex-col gap-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
      {/* Product Description */}
      {product.description && (
        <div className="prose prose-sm text-neutral-700 leading-relaxed font-light">
          <p className="whitespace-pre-line text-sm">{product.description}</p>
        </div>
      )}

      {/* Craftsmanship Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-neutral-100">
        <div className="bg-[#faf9f6] p-5 rounded-md border border-neutral-200/60">
          <div className="w-2 h-2 rounded-full bg-[#cda434] mb-2" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-black mb-1.5">
            Artisan Handcraft
          </h4>
          <p className="text-xs text-neutral-600 leading-relaxed font-light">
            Individually tailored in our Kathmandu atelier with meticulous stitchery and hand-embellished accents.
          </p>
        </div>

        <div className="bg-[#faf9f6] p-5 rounded-md border border-neutral-200/60">
          <div className="w-2 h-2 rounded-full bg-[#cda434] mb-2" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-black mb-1.5">
            Fabric & Comfort
          </h4>
          <p className="text-xs text-neutral-600 leading-relaxed font-light">
            Breathable, premium festive weaves lined with soft cotton-mul for effortless wear during day-to-night celebrations.
          </p>
        </div>

        <div className="bg-[#faf9f6] p-5 rounded-md border border-neutral-200/60">
          <div className="w-2 h-2 rounded-full bg-[#cda434] mb-2" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-black mb-1.5">
            Garment Care
          </h4>
          <p className="text-xs text-neutral-600 leading-relaxed font-light">
            Professional dry clean only to protect metallic threads, hand embroidery, and fine silk/chiffon finishes.
          </p>
        </div>
      </div>
    </div>
  )
}

const ShippingTab = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-300 max-w-4xl mx-auto">
      <div className="p-6 bg-[#faf9f6] rounded-md border border-neutral-200/60 flex flex-col justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#cda434] block mb-1">
            Kathmandu Valley
          </span>
          <h4 className="text-sm font-serif font-bold text-black mb-2">
            Express Doorstep Delivery
          </h4>
          <p className="text-xs text-neutral-600 leading-relaxed font-light">
            Delivered directly to your door in Kathmandu, Lalitpur, and Bhaktapur within 24 to 48 hours. Cash on Delivery (COD) & QR payments supported.
          </p>
        </div>
        <div className="mt-4 pt-3 border-t border-neutral-200/60 text-[11px] font-medium text-black">
          Timeline: 24 - 48 Hours
        </div>
      </div>

      <div className="p-6 bg-[#faf9f6] rounded-md border border-neutral-200/60 flex flex-col justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#cda434] block mb-1">
            Across Nepal
          </span>
          <h4 className="text-sm font-serif font-bold text-black mb-2">
            Provincial Express Courier
          </h4>
          <p className="text-xs text-neutral-600 leading-relaxed font-light">
            Shipped across Pokhara, Chitwan, Biratnagar, Butwal, and all 7 provinces via trusted courier partners with tracking.
          </p>
        </div>
        <div className="mt-4 pt-3 border-t border-neutral-200/60 text-[11px] font-medium text-black">
          Timeline: 2 - 4 Business Days
        </div>
      </div>

      <div className="p-6 bg-[#faf9f6] rounded-md border border-neutral-200/60 flex flex-col justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#cda434] block mb-1">
            International Diaspora
          </span>
          <h4 className="text-sm font-serif font-bold text-black mb-2">
            Worldwide DHL Express
          </h4>
          <p className="text-xs text-neutral-600 leading-relaxed font-light">
            Fast, insured international air shipping to patrons across the USA, Australia, UK, Canada, and Europe.
          </p>
        </div>
        <div className="mt-4 pt-3 border-t border-neutral-200/60 text-[11px] font-medium text-black">
          Timeline: 4 - 7 Business Days
        </div>
      </div>
    </div>
  )
}

const AlterationsTab = ({ productTitle }: { productTitle?: string }) => {
  const whatsappUrl = BRAND.getWhatsappInquiryUrl(productTitle)

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-300 max-w-3xl mx-auto text-center">
      <div className="p-8 bg-[#faf9f6] rounded-md border border-neutral-200/60">
        <h4 
          className="text-xl font-bold text-black mb-2"
          style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
        >
          Complimentary Boutique Alterations
        </h4>
        <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed max-w-xl mx-auto mb-6">
          Every silhouette should flatter your natural poise. If you need kurtha sleeve adjustments, bust darting, or hem alterations, our Kathmandu atelier provides fitting assistance.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-lg mx-auto mb-6">
          <div className="p-4 bg-white rounded border border-neutral-200/70 text-xs">
            <span className="font-semibold text-black block mb-1">3-Day Exchange Guarantee</span>
            <p className="text-neutral-500 font-light leading-normal">
              Not the right size? Exchange for another size within 3 days of parcel delivery with security tag intact.
            </p>
          </div>
          <div className="p-4 bg-white rounded border border-neutral-200/70 text-xs">
            <span className="font-semibold text-black block mb-1">Custom Measurements</span>
            <p className="text-neutral-500 font-light leading-normal">
              Need custom sizing? Share your bust, waist, and height measurements directly with our team.
            </p>
          </div>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-black text-white hover:bg-[#cda434] transition-colors rounded-sm text-xs font-semibold tracking-wider uppercase"
        >
          <span>Chat with Styling Concierge</span>
          <span className="text-xs">→</span>
        </a>
      </div>
    </div>
  )
}

export default ProductTabs

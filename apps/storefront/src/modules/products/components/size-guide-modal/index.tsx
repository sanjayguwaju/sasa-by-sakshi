"use client"

import { useState, useEffect } from "react"
import { BRAND } from "@lib/constants/brand"

type SizeGuideModalProps = {
  isOpen: boolean
  onClose: () => void
}

type MeasurementRow = {
  size: string
  label: string
  bustIn: number
  waistIn: number
  hipIn: number
  kurthaLengthIn: number
  pantWaistIn: number
  pantLengthIn: number
}

const SIZE_CHART: MeasurementRow[] = [
  { size: "XS", label: "34", bustIn: 34, waistIn: 30, hipIn: 38, kurthaLengthIn: 44, pantWaistIn: 28, pantLengthIn: 38 },
  { size: "S",  label: "36", bustIn: 36, waistIn: 32, hipIn: 40, kurthaLengthIn: 45, pantWaistIn: 30, pantLengthIn: 38.5 },
  { size: "M",  label: "38", bustIn: 38, waistIn: 34, hipIn: 42, kurthaLengthIn: 45, pantWaistIn: 32, pantLengthIn: 39 },
  { size: "L",  label: "40", bustIn: 40, waistIn: 36, hipIn: 44, kurthaLengthIn: 46, pantWaistIn: 34, pantLengthIn: 39.5 },
  { size: "XL", label: "42", bustIn: 42, waistIn: 38, hipIn: 46, kurthaLengthIn: 46, pantWaistIn: 36, pantLengthIn: 40 },
  { size: "XXL", label: "44", bustIn: 44, waistIn: 40, hipIn: 48, kurthaLengthIn: 47, pantWaistIn: 38, pantLengthIn: 40 },
]

export default function SizeGuideModal({ isOpen, onClose }: SizeGuideModalProps) {
  const [unit, setUnit] = useState<"in" | "cm">("in")

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const formatValue = (inches: number) => {
    if (unit === "in") return `${inches}"`
    return `${Math.round(inches * 2.54)} cm`
  }

  const conciergeUrl = BRAND.getWhatsappInquiryUrl("Kurtha Sizing Consultation")

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm animate-fadeIn">
      {/* Modal Card */}
      <div 
        className="relative w-full max-w-2xl bg-white rounded-lg shadow-2xl overflow-hidden border border-neutral-200 flex flex-col max-h-[90vh]"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 bg-[#faf9f6]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#cda434]" />
            <h3 
              className="text-lg font-bold text-black uppercase tracking-tight"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              Atelier Size Guide & Measurements
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-neutral-400 hover:text-black transition-colors p-1 rounded-full hover:bg-neutral-100"
            aria-label="Close size guide"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content Body (Scrollable) */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Unit Toggle & Description */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-neutral-600 font-light leading-relaxed">
              Standard garment measurements for Sasa by Sakshi Kurtha Sets. Measurements reflect the ready garment circumference.
            </p>

            <div className="flex items-center self-start sm:self-auto bg-neutral-100 rounded-full p-0.5 border border-neutral-200 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setUnit("in")}
                className={`px-3 py-1 rounded-full transition-colors ${
                  unit === "in" ? "bg-black text-white shadow-xs" : "text-neutral-600 hover:text-black"
                }`}
              >
                Inches (&quot;)
              </button>
              <button
                type="button"
                onClick={() => setUnit("cm")}
                className={`px-3 py-1 rounded-full transition-colors ${
                  unit === "cm" ? "bg-black text-white shadow-xs" : "text-neutral-600 hover:text-black"
                }`}
              >
                CM
              </button>
            </div>
          </div>

          {/* Size Table */}
          <div className="border border-neutral-200 rounded overflow-hidden overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#faf9f6] text-neutral-600 uppercase text-[10px] tracking-wider border-b border-neutral-200">
                <tr>
                  <th className="py-2.5 px-3 font-bold text-black">Size</th>
                  <th className="py-2.5 px-3 font-semibold">Kurtha Bust</th>
                  <th className="py-2.5 px-3 font-semibold">Kurtha Waist</th>
                  <th className="py-2.5 px-3 font-semibold">Kurtha Hip</th>
                  <th className="py-2.5 px-3 font-semibold">Kurtha Length</th>
                  <th className="py-2.5 px-3 font-semibold">Pant Waist (Elastic)</th>
                  <th className="py-2.5 px-3 font-semibold">Pant Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 font-mono">
                {SIZE_CHART.map((row) => (
                  <tr key={row.size} className="hover:bg-amber-50/40 transition-colors">
                    <td className="py-2.5 px-3 font-sans font-bold text-black">
                      {row.size} <span className="text-neutral-400 font-normal">({row.label})</span>
                    </td>
                    <td className="py-2.5 px-3 text-neutral-800">{formatValue(row.bustIn)}</td>
                    <td className="py-2.5 px-3 text-neutral-800">{formatValue(row.waistIn)}</td>
                    <td className="py-2.5 px-3 text-neutral-800">{formatValue(row.hipIn)}</td>
                    <td className="py-2.5 px-3 text-neutral-800">{formatValue(row.kurthaLengthIn)}</td>
                    <td className="py-2.5 px-3 text-neutral-800">{formatValue(row.pantWaistIn)}</td>
                    <td className="py-2.5 px-3 text-neutral-800">{formatValue(row.pantLengthIn)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* How to Measure Guidelines */}
          <div className="bg-[#faf9f6] p-4 rounded-md border border-neutral-200/80">
            <h4 className="text-xs font-bold uppercase tracking-wider text-black mb-3">
              How To Measure For Your Perfect Fit
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-neutral-600 font-light">
              <div className="flex items-start gap-2">
                <span className="font-bold text-[#cda434]">•</span>
                <div>
                  <strong className="text-black font-semibold">Bust: </strong>
                  Measure around the fullest point of your chest holding the tape comfortably snug.
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-[#cda434]">•</span>
                <div>
                  <strong className="text-black font-semibold">Waist: </strong>
                  Measure around your natural waistline, where you typically tie or zip your bottoms.
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-[#cda434]">•</span>
                <div>
                  <strong className="text-black font-semibold">Hips: </strong>
                  Stand with feet together and measure around the fullest curve of your hips.
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-bold text-[#cda434]">•</span>
                <div>
                  <strong className="text-black font-semibold">Fitting Tip: </strong>
                  If your bust and waist fall between sizes, we advise selecting the larger size.
                </div>
              </div>
            </div>
          </div>

          {/* Custom Fitting Assistance CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-md bg-stone-900 text-white">
            <div>
              <p className="text-xs font-semibold text-white">Need Custom Sizing or Length Alterations?</p>
              <p className="text-[11px] text-neutral-400 font-light mt-0.5">
                Share your measurements directly with Sakshi&apos;s styling team on WhatsApp for bespoke fitting.
              </p>
            </div>
            <a
              href={conciergeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[#cda434] hover:bg-[#dfb53d] text-black font-bold uppercase tracking-wider text-[10px] rounded-sm shrink-0 transition-colors"
            >
              Ask Atelier on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

import { Metadata } from "next"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Scissors, Leaf, Sparkles } from "lucide-react"

export const metadata: Metadata = {
  title: "Our Story | Sasa by Sakshi",
  description: "Discover the craftsmanship and story behind Sasa by Sakshi, handcrafted in Kathmandu, Nepal.",
}

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Header */}
      <div className="relative py-24 bg-[#0a0a0a] text-white text-center px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1920&q=80"
            alt="Atelier Sasa by Sakshi"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#cda434]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#cda434]">
              Kathmandu Atelier
            </span>
          </div>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight mb-4"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
          >
            Our Story
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 font-light max-w-lg mx-auto leading-relaxed">
            Born from a devotion to Nepal&apos;s rich textile heritage, bespoke silhouettes, and the art of celebratory dressing.
          </p>
        </div>
      </div>

      {/* Main Philosophy */}
      <div className="content-container max-w-5xl mx-auto py-20 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 block mb-2">
              The Atelier Philosophy
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold text-black uppercase tracking-tight mb-6 leading-snug"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              Where Ancient Craft Meets Contemporary Grace
            </h2>
            <div className="w-12 h-[2px] bg-[#cda434] mb-6" />
            <p className="text-sm text-gray-600 font-light leading-relaxed mb-4">
              At Sasa by Sakshi, we believe ethnic couture should feel as sublime as it looks. Every Kurtha set in our boutique is conceptualized in our Kathmandu design studio, balancing timeless royal motifs with silhouettes tailored for the modern woman.
            </p>
            <p className="text-sm text-gray-600 font-light leading-relaxed">
              From delicate thread zardozi on tissue organza to breathable daily Chanderi cottons, each piece honors the artisan hands that cut, sew, and embellish it.
            </p>
          </div>
          <div className="relative aspect-4/5 rounded-sm overflow-hidden bg-[#faf9f6] border border-gray-200">
            <img
              src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=1000&q=80"
              alt="Artisanal Kurtha Crafting"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Brand Values */}
        <div className="border-t border-b border-gray-100 py-16 mb-20">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 block mb-2">
              Our Core Pillars
            </span>
            <h3
              className="text-2xl font-bold text-black uppercase"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              Crafted with Purpose
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-[#faf9f6] border border-gray-100 rounded-lg">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#cda434]/10 text-[#cda434] flex items-center justify-center">
                <Scissors className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-black mb-2">
                Artisanal Tailoring
              </h4>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Empowering local master tailors and artisans in Kathmandu through fair ethical craftsmanship.
              </p>
            </div>
            <div className="p-6 bg-[#faf9f6] border border-gray-100 rounded-lg">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#cda434]/10 text-[#cda434] flex items-center justify-center">
                <Leaf className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-black mb-2">
                Pure Natural Fabrics
              </h4>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Hand-picked mulberry silks, breathable pure cottons, and rich georgettes selected for exceptional comfort.
              </p>
            </div>
            <div className="p-6 bg-[#faf9f6] border border-gray-100 rounded-lg">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#cda434]/10 text-[#cda434] flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-black mb-2">
                Timeless Elegance
              </h4>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                Garments that transcend seasonal trends, creating lasting heirloom pieces you cherish for years.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-[#0a0a0a] text-white p-12 rounded-sm">
          <h3
            className="text-2xl sm:text-3xl font-bold uppercase mb-4"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
          >
            Experience Sasa by Sakshi
          </h3>
          <p className="text-xs sm:text-sm text-gray-300 font-light max-w-md mx-auto mb-8 leading-relaxed">
            Explore our latest festive arrivals, everyday sets, and limited artisanal drops.
          </p>
          <LocalizedClientLink
            href="/store"
            className="inline-block px-8 py-4 bg-white text-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#cda434] hover:text-white transition-all shadow-lg"
          >
            Shop the Collection
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  )
}

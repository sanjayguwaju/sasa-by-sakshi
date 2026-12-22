export const BRAND = {
  name: "Sasa by Sakshi",
  shortName: "Sasa",
  tagline: "Timeless handcrafted ethnic couture designed for celebratory moments and everyday grace.",
  founder: "Sakshi",
  location: "Kathmandu, Nepal",
  studioAddress: "Boutique Atelier, Kathmandu, Nepal",
  email: "concierge@sasabysakshi.com",
  phoneDisplay: "+977 (Studio Concierge)",
  
  // WhatsApp Configuration
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "9779800000000",
  get whatsappUrl() {
    const cleanNumber = this.whatsappNumber.replace(/[^0-9]/g, "")
    return `https://wa.me/${cleanNumber}`
  },
  getWhatsappInquiryUrl(productTitle?: string) {
    const cleanNumber = this.whatsappNumber.replace(/[^0-9]/g, "")
    const text = productTitle
      ? `Namaste Sakshi! 🙏 I am interested in the ${productTitle} and would like to inquire about sizing, fabric, and availability.`
      : `Namaste Sakshi! 🙏 I am browsing Sasa by Sakshi and would like styling assistance.`
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`
  },

  // Social Channels
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/sasabysakshi",
  tiktokUrl: process.env.NEXT_PUBLIC_TIKTOK_URL || "https://tiktok.com/@sasabysakshi",
  facebookUrl: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://facebook.com/sasabysakshi",

  // Delivery & Policy
  delivery: {
    ktmTimeline: "24 - 48 Hours (Express Doorstep)",
    nepalTimeline: "2 - 4 Business Days (All Provinces)",
    diasporaTimeline: "4 - 7 Business Days (Worldwide DHL Express)",
    exchangeWindow: "3 Days for unworn pieces with security tag intact",
  },
} as const

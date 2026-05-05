const imageBySlug = {
  "paracetamol-500mg": "https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "dolo-650": "https://images.pexels.com/photos/3873146/pexels-photo-3873146.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "ibuprofen-200mg": "https://images.pexels.com/photos/593451/pexels-photo-593451.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "cetirizine-10mg": "https://images.pexels.com/photos/208518/pexels-photo-208518.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "metformin-500mg": "https://images.pexels.com/photos/6941884/pexels-photo-6941884.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "glycomet-500": "https://images.pexels.com/photos/3873177/pexels-photo-3873177.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "low-dose-aspirin-75mg": "https://images.pexels.com/photos/3683101/pexels-photo-3683101.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "rosuvastatin-10mg": "https://images.pexels.com/photos/3786157/pexels-photo-3786157.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "azithromycin-500mg": "https://images.pexels.com/photos/593451/pexels-photo-593451.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "pantoprazole-40mg": "https://images.pexels.com/photos/3683101/pexels-photo-3683101.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "oral-rehydration-salts": "https://images.pexels.com/photos/6994987/pexels-photo-6994987.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "saline-nasal-spray": "https://images.pexels.com/photos/8949990/pexels-photo-8949990.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "benzoyl-peroxide-5-gel": "https://images.pexels.com/photos/4465831/pexels-photo-4465831.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "clotrimazole-1-cream": "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "hydrocortisone-1-cream": "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "niacinamide-10-serum": "https://images.pexels.com/photos/6621466/pexels-photo-6621466.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "ceramide-moisturizer": "https://images.pexels.com/photos/4465830/pexels-photo-4465830.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "spf-50-sunscreen": "https://images.pexels.com/photos/4465828/pexels-photo-4465828.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "vitamin-c-500mg": "https://images.pexels.com/photos/3872370/pexels-photo-3872370.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "vitamin-d3-1000iu": "https://images.pexels.com/photos/3786157/pexels-photo-3786157.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "baby-lotion": "https://images.pexels.com/photos/4465830/pexels-photo-4465830.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "baby-diapers-medium": "https://images.pexels.com/photos/3933251/pexels-photo-3933251.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "baby-wipes-sensitive": "https://images.pexels.com/photos/4465824/pexels-photo-4465824.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "surgical-face-masks": "https://images.pexels.com/photos/3957987/pexels-photo-3957987.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "cotton-ear-buds": "https://images.pexels.com/photos/3735657/pexels-photo-3735657.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "disposable-hand-gloves": "https://images.pexels.com/photos/3786215/pexels-photo-3786215.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "hand-sanitizer": "https://images.pexels.com/photos/3987149/pexels-photo-3987149.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "sterile-cotton-roll": "https://images.pexels.com/photos/6621271/pexels-photo-6621271.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "antiseptic-wipes": "/assets/antiseptic-wipes.jpg",
  "adhesive-bandages": "https://images.pexels.com/photos/7788496/pexels-photo-7788496.jpeg?auto=compress&cs=tinysrgb&w=1200"
}

const fallbackByCategory = {
  "Pain Relief": "https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "Allergy Care": "https://images.pexels.com/photos/208518/pexels-photo-208518.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "Diabetes": "https://images.pexels.com/photos/6941884/pexels-photo-6941884.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "Heart Care": "https://images.pexels.com/photos/3683101/pexels-photo-3683101.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "Skin Care": "https://images.pexels.com/photos/4465831/pexels-photo-4465831.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "Vitamins": "https://images.pexels.com/photos/3872370/pexels-photo-3872370.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "Baby Care": "https://images.pexels.com/photos/6621143/pexels-photo-6621143.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "Body Hygiene": "https://images.pexels.com/photos/3987149/pexels-photo-3987149.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "General Care": "https://images.pexels.com/photos/6994987/pexels-photo-6994987.jpeg?auto=compress&cs=tinysrgb&w=1200"
}

export const getProductImage = (medicine) =>
  imageBySlug[medicine.slug] || fallbackByCategory[medicine.category] || fallbackByCategory["General Care"]

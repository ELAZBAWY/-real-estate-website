import { Property } from "@/types/property";

const imageSet = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
  "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
  "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=800",
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800",
  "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800",
  "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800"
];

const commonAmenities = [
  "Pool",
  "Gym",
  "Underground Parking",
  "24/7 Security",
  "Kids Area",
  "Clubhouse"
];

export const properties: Property[] = [
  {
    id: "aurum-residence-a1",
    title: "Aurum Residence A1",
    type: "apartment",
    location: "New Cairo, Cairo",
    compound: "Aurum Residence",
    price: 4500000,
    area: 165,
    bedrooms: 3,
    bathrooms: 3,
    floor: 4,
    finishing: "fully",
    deliveryYear: 2026,
    status: "available",
    images: [imageSet[0], imageSet[1], imageSet[2], imageSet[3], imageSet[4]],
    description:
      "A refined apartment with a generous reception, serene bedrooms, and access to landscaped courtyards in the heart of New Cairo.",
    amenities: commonAmenities,
    coordinates: [30.0131, 31.4913],
    paymentPlans: [
      { name: "Signature 5 Years", downPayment: 15, years: 5, monthlyPayment: 63750 },
      { name: "Prestige 7 Years", downPayment: 20, years: 7, monthlyPayment: 42857 }
    ],
    featured: true
  },
  {
    id: "royal-villa-v7",
    title: "Royal Villa V7",
    type: "villa",
    location: "Sheikh Zayed, Giza",
    compound: "Royal Greens",
    price: 14500000,
    area: 420,
    bedrooms: 5,
    bathrooms: 6,
    floor: 2,
    finishing: "fully",
    deliveryYear: 2025,
    status: "available",
    images: [imageSet[1], imageSet[2], imageSet[3], imageSet[4], imageSet[5]],
    description:
      "A private villa with double-height living spaces, an internal garden, and a calm western Cairo address minutes from the Grand Egyptian Museum corridor.",
    amenities: ["Private Garden", "Pool", "Gym", "Smart Home", "Parking", "Security"],
    coordinates: [30.0333, 30.9769],
    paymentPlans: [
      { name: "Villa Cash Plus", downPayment: 30, years: 4, monthlyPayment: 211458 },
      { name: "Villa 6 Years", downPayment: 25, years: 6, monthlyPayment: 151042 }
    ],
    featured: true
  },
  {
    id: "nile-view-office-18",
    title: "Nile View Office 18",
    type: "office",
    location: "New Capital, Cairo",
    compound: "Nile Business District",
    price: 6200000,
    area: 128,
    bedrooms: 0,
    bathrooms: 2,
    floor: 18,
    finishing: "core",
    deliveryYear: 2027,
    status: "available",
    images: [imageSet[2], imageSet[6], imageSet[4], imageSet[5], imageSet[1]],
    description:
      "A high-floor commercial office with dramatic skyline views, flexible fit-out options, and direct access to business district services.",
    amenities: ["Concierge", "Meeting Rooms", "Parking", "Security", "Fiber Internet"],
    coordinates: [30.0167, 31.7000],
    paymentPlans: [
      { name: "Business 6 Years", downPayment: 15, years: 6, monthlyPayment: 73194 },
      { name: "Business 8 Years", downPayment: 20, years: 8, monthlyPayment: 51667 }
    ],
    featured: true
  },
  {
    id: "marassi-townhouse-t4",
    title: "Marassi Townhouse T4",
    type: "townhouse",
    location: "North Coast, Matrouh",
    compound: "Marassi Bay",
    price: 11800000,
    area: 310,
    bedrooms: 4,
    bathrooms: 5,
    floor: 2,
    finishing: "semi",
    deliveryYear: 2026,
    status: "reserved",
    images: [imageSet[3], imageSet[4], imageSet[5], imageSet[0], imageSet[6]],
    description:
      "A coastal townhouse with open family rooms, multiple terraces, and beach club access across one of Egypt's most desired summer addresses.",
    amenities: ["Beach Club", "Pool", "Kids Area", "Security", "Parking", "Retail Promenade"],
    coordinates: [30.9906, 28.7347],
    paymentPlans: [
      { name: "Coast 5 Years", downPayment: 20, years: 5, monthlyPayment: 157333 },
      { name: "Coast 7 Years", downPayment: 25, years: 7, monthlyPayment: 105357 }
    ]
  },
  {
    id: "zayed-penthouse-p2",
    title: "Zayed Penthouse P2",
    type: "apartment",
    location: "Sheikh Zayed, Giza",
    compound: "Ivory Heights",
    price: 7800000,
    area: 235,
    bedrooms: 4,
    bathrooms: 4,
    floor: 9,
    finishing: "fully",
    deliveryYear: 2025,
    status: "available",
    images: [imageSet[4], imageSet[1], imageSet[2], imageSet[3], imageSet[0]],
    description:
      "An elegant penthouse with a wide terrace, private suite layout, and west Cairo views from a boutique low-density community.",
    amenities: commonAmenities,
    coordinates: [30.0521, 30.9592],
    paymentPlans: [
      { name: "Penthouse 5 Years", downPayment: 20, years: 5, monthlyPayment: 104000 },
      { name: "Penthouse 8 Years", downPayment: 25, years: 8, monthlyPayment: 60938 }
    ]
  },
  {
    id: "katameya-villa-v3",
    title: "Katameya Villa V3",
    type: "villa",
    location: "Katameya, Cairo",
    compound: "Katameya Gardens",
    price: 16600000,
    area: 470,
    bedrooms: 6,
    bathrooms: 7,
    floor: 2,
    finishing: "fully",
    deliveryYear: 2026,
    status: "available",
    images: [imageSet[5], imageSet[0], imageSet[3], imageSet[4], imageSet[2]],
    description:
      "A grand family villa with formal and casual living rooms, a private pool zone, and discreet service areas for effortless hosting.",
    amenities: ["Private Pool", "Private Garden", "Driver Room", "Gym", "Parking", "Security"],
    coordinates: [29.9814, 31.4378],
    paymentPlans: [
      { name: "Grand 6 Years", downPayment: 25, years: 6, monthlyPayment: 172917 },
      { name: "Grand 8 Years", downPayment: 30, years: 8, monthlyPayment: 121042 }
    ]
  },
  {
    id: "capital-loft-l9",
    title: "Capital Loft L9",
    type: "apartment",
    location: "New Capital, Cairo",
    compound: "Capital Lofts",
    price: 3900000,
    area: 118,
    bedrooms: 2,
    bathrooms: 2,
    floor: 9,
    finishing: "semi",
    deliveryYear: 2027,
    status: "available",
    images: [imageSet[0], imageSet[4], imageSet[1], imageSet[5], imageSet[3]],
    description:
      "A polished two-bedroom loft planned around natural light, efficient storage, and close proximity to the Green River district.",
    amenities: ["Pool", "Co-working Lounge", "Gym", "Security", "Parking"],
    coordinates: [30.0276, 31.7265],
    paymentPlans: [
      { name: "Loft 7 Years", downPayment: 10, years: 7, monthlyPayment: 41786 },
      { name: "Loft 9 Years", downPayment: 15, years: 9, monthlyPayment: 30694 }
    ]
  },
  {
    id: "gouna-chalet-c5",
    title: "Gouna Chalet C5",
    type: "apartment",
    location: "El Gouna, Red Sea",
    compound: "Lagoon Court",
    price: 5200000,
    area: 140,
    bedrooms: 3,
    bathrooms: 2,
    floor: 1,
    finishing: "fully",
    deliveryYear: 2025,
    status: "sold",
    images: [imageSet[2], imageSet[5], imageSet[4], imageSet[0], imageSet[1]],
    description:
      "A bright resort chalet with lagoon-facing reception spaces, hotel-grade finishing, and access to year-round Red Sea amenities.",
    amenities: ["Lagoon Access", "Pool", "Beach Shuttle", "Security", "Parking"],
    coordinates: [27.3942, 33.6782],
    paymentPlans: [
      { name: "Resort 4 Years", downPayment: 25, years: 4, monthlyPayment: 81250 },
      { name: "Resort 6 Years", downPayment: 30, years: 6, monthlyPayment: 50556 }
    ]
  },
  {
    id: "business-arcade-s12",
    title: "Business Arcade S12",
    type: "commercial",
    location: "New Cairo, Cairo",
    compound: "Golden Arcade",
    price: 9100000,
    area: 156,
    bedrooms: 0,
    bathrooms: 2,
    floor: 0,
    finishing: "core",
    deliveryYear: 2026,
    status: "available",
    images: [imageSet[6], imageSet[2], imageSet[5], imageSet[0], imageSet[4]],
    description:
      "A ground-floor commercial unit with high visibility frontage, flexible fit-out options, and all-day foot traffic from nearby residences.",
    amenities: ["Retail Frontage", "Parking", "Security", "Storage", "Outdoor Seating"],
    coordinates: [30.0295, 31.4718],
    paymentPlans: [
      { name: "Retail 5 Years", downPayment: 20, years: 5, monthlyPayment: 121333 },
      { name: "Retail 7 Years", downPayment: 25, years: 7, monthlyPayment: 81250 }
    ]
  },
  {
    id: "maadi-garden-a6",
    title: "Maadi Garden A6",
    type: "apartment",
    location: "Maadi, Cairo",
    compound: "Maadi Grove",
    price: 6100000,
    area: 190,
    bedrooms: 3,
    bathrooms: 3,
    floor: 2,
    finishing: "fully",
    deliveryYear: 2025,
    status: "available",
    images: [imageSet[4], imageSet[3], imageSet[2], imageSet[1], imageSet[0]],
    description:
      "A calm garden-facing apartment with an efficient family layout, private terrace, and quick access to Maadi's international schools.",
    amenities: commonAmenities,
    coordinates: [29.9602, 31.2569],
    paymentPlans: [
      { name: "Garden 5 Years", downPayment: 15, years: 5, monthlyPayment: 86417 },
      { name: "Garden 7 Years", downPayment: 20, years: 7, monthlyPayment: 58095 }
    ]
  },
  {
    id: "alexandria-suite-a8",
    title: "Alexandria Suite A8",
    type: "apartment",
    location: "Smouha, Alexandria",
    compound: "Mediterranean Gate",
    price: 3700000,
    area: 132,
    bedrooms: 2,
    bathrooms: 2,
    floor: 8,
    finishing: "semi",
    deliveryYear: 2026,
    status: "reserved",
    images: [imageSet[5], imageSet[2], imageSet[0], imageSet[1], imageSet[4]],
    description:
      "A compact city suite with an open living zone, balcony, and convenient access to Smouha's medical and retail districts.",
    amenities: ["Lobby", "Security", "Parking", "Gym", "Kids Area"],
    coordinates: [31.2058, 29.9245],
    paymentPlans: [
      { name: "City 5 Years", downPayment: 10, years: 5, monthlyPayment: 55500 },
      { name: "City 8 Years", downPayment: 15, years: 8, monthlyPayment: 32760 }
    ]
  },
  {
    id: "october-townhouse-t9",
    title: "October Townhouse T9",
    type: "townhouse",
    location: "6th of October, Giza",
    compound: "Oak Park",
    price: 8900000,
    area: 285,
    bedrooms: 4,
    bathrooms: 4,
    floor: 2,
    finishing: "semi",
    deliveryYear: 2027,
    status: "available",
    images: [imageSet[1], imageSet[5], imageSet[3], imageSet[2], imageSet[0]],
    description:
      "A well-proportioned townhouse with a family lounge, roof terrace, and neighborhood parks woven through a quiet October community.",
    amenities: ["Clubhouse", "Parks", "Pool", "Security", "Parking", "Retail Plaza"],
    coordinates: [29.9285, 30.9188],
    paymentPlans: [
      { name: "Townhouse 6 Years", downPayment: 20, years: 6, monthlyPayment: 98889 },
      { name: "Townhouse 8 Years", downPayment: 25, years: 8, monthlyPayment: 69531 }
    ]
  }
];

export const featuredProperties = properties.filter((property) => property.featured);

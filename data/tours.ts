export type Tour = {
  slug: string
  title: string
  badge?: string
  rating: number
  reviewsCount: number
  durationDays: number
  startEnd: string
  price: number
  oldPrice?: number
  discountPercent?: number
  images: string[]
  quote: { text: string; author: string; score: number; month: string }
  highlights: string[]
  itinerary: { day: number; title: string; desc: string }[]
  pinnedPlaces: string[]
  mapImage: string
}

export const tours: Tour[] = [
  {
    slug: "taj-mahal-and-wildlife",
    title: "Taj Mahal and Wildlife with Royal Stay at Castles",
    badge: "Best Seller",
    rating: 4.8,
    reviewsCount: 546,
    durationDays: 11,
    startEnd: "Start and end in New Delhi",
    price: 696,
    oldPrice: 1420,
    discountPercent: 51,
    images: [
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1582550945154-66ea8fff25e1?auto=format&fit=crop&w=1400&q=80",
    ],
    quote: {
      text: "The castle/fort hotels were really unique and unforgettable.",
      author: "Anonymous",
      score: 5.0,
      month: "December",
    },
    highlights: ["Royal castle stays", "Taj Mahal sunrise visit", "Wildlife safari", "Small group experience"],
    itinerary: [
      { day: 1, title: "Arrive in Delhi", desc: "Airport pickup and check-in. Evening at leisure." },
      { day: 2, title: "Old Delhi & Markets", desc: "Guided city tour, street food, and heritage sights." },
      { day: 3, title: "Agra & Taj Mahal", desc: "Drive to Agra. Sunrise Taj Mahal visit." },
    ],
    pinnedPlaces: ["New Delhi", "Agra", "Jaipur", "Ranthambore"],
    mapImage:
      "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1400&q=80",
  },
    {
    slug: "europe-jewel",
    title: "Europe Jewel",
    badge: "Top Pick",
    rating: 4.5,
    reviewsCount: 384,
    durationDays: 14,
    startEnd: "Start in Paris, end in Rome",
    price: 2486,
    oldPrice: 2925,
    discountPercent: 15,
    images: [
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1520975958225-0b5f9c8c3e75?auto=format&fit=crop&w=1400&q=80",
    ],
    quote: {
      text: "Great pace and amazing cities—perfect first Europe trip.",
      author: "Kathrin",
      score: 4.8,
      month: "October",
    },
    highlights: ["Paris highlights", "Swiss Alps views", "Venice canals", "Rome landmarks"],
    itinerary: [
      { day: 1, title: "Arrive in Paris", desc: "Welcome dinner and evening walk." },
      { day: 2, title: "Paris City Tour", desc: "Eiffel Tower area and museums." },
      { day: 3, title: "Travel to Switzerland", desc: "Scenic ride and mountain village stay." },
    ],
    pinnedPlaces: ["Paris", "Lucerne", "Venice", "Rome"],
    mapImage: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "around-morocco",
    title: "Around Morocco (Guided tour/4 Stars Superior Hotels)",
    badge: "Popular",
    rating: 4.7,
    reviewsCount: 95,
    durationDays: 8,
    startEnd: "Start in Marrakech, end in Casablanca",
    price: 1803,
    oldPrice: 2575,
    discountPercent: 30,
    images: [
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1489493887464-892be6d1daae?auto=format&fit=crop&w=1400&q=80",
    ],
    quote: {
      text: "Medinas, food, and desert vibes—super fun group.",
      author: "Dilimar",
      score: 4.9,
      month: "May",
    },
    highlights: ["Marrakech souks", "Atlas Mountains", "Desert sunset", "Historic medinas"],
    itinerary: [
      { day: 1, title: "Arrive in Marrakech", desc: "Old town stroll and dinner." },
      { day: 2, title: "Atlas Mountains", desc: "Day trip and viewpoints." },
      { day: 3, title: "Desert Experience", desc: "Camel ride and camp night." },
    ],
    pinnedPlaces: ["Marrakech", "Ait Benhaddou", "Merzouga", "Casablanca"],
    mapImage: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "pharaohs-nile-cruise",
    title: "Pharaohs Nile Cruise Adventure – Return Flights Included",
    badge: "Best Deal",
    rating: 4.7,
    reviewsCount: 1335,
    durationDays: 8,
    startEnd: "Start in Cairo, end in Cairo",
    price: 878,
    oldPrice: 1950,
    discountPercent: 55,
    images: [
      "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1553913861-c0fddf2619ee?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1590086782957-93c06ef21604?auto=format&fit=crop&w=1400&q=80",
    ],
    quote: {
      text: "Loved the cruise days—easy travel and great views.",
      author: "Holiday",
      score: 5.0,
      month: "January",
    },
    highlights: ["Giza pyramids", "Nile cruise", "Temple visits", "Local guides"],
    itinerary: [
      { day: 1, title: "Arrive in Cairo", desc: "Hotel check-in and orientation." },
      { day: 2, title: "Pyramids & Museum", desc: "Giza plateau and highlights tour." },
      { day: 3, title: "Board Nile Cruise", desc: "Relax on deck and dinner." },
    ],
    pinnedPlaces: ["Cairo", "Luxor", "Edfu", "Aswan"],
    mapImage: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1400&q=80",
  },

]

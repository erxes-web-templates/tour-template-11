export const topStats = [
  "Shop 2,500 operators",
  "4.6 stars on Trustpilot (9,634 reviews)",
  "24/7 customer support",
  "Free eSIM",
]

export const navLinks = ["Destinations", "Adventure Styles", "Mega Sale", "Contact"]

export const destinationOptions = [
  { label: "Europe", type: "Continent" },
  { label: "Asia", type: "Continent" },
  { label: "Africa", type: "Continent" },
  { label: "Latin America", type: "Continent" },
  { label: "Oceania", type: "Continent" },
  { label: "India", type: "Country" },
  { label: "Japan", type: "Country" },
  { label: "Vietnam", type: "Country" },
  { label: "Iceland", type: "Country" },
  { label: "New Zealand", type: "Country" },
]

export const dealChips = ["Italy deals", "South Africa deals", "Japan deals", "Portugal deals", "Vietnam deals"]

export type DealCard = {
  tag: string
  title: string
  days: string
  rating: number
  reviews: number
  fromOld: number
  fromNow: number
  discount: string
  image: string          // 👈 where it should navigate
  caption?: string      // bottom caption like the real site
}
export const dealCards: DealCard[] = [
  {
    tag: "Top deals",
    title: "Pharaohs Nile Cruise Adventure - Return Flights Included",
    days: "8 days",
    rating: 4.7,
    reviews: 1332,
    fromOld: 1950,
    fromNow: 878,
    discount: "-55% OFF",
    image:
      "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1600&q=80",
  },
  {
    tag: "Top deals",
    title: "Europe Jewel",
    days: "14 days",
    rating: 4.5,
    reviews: 384,
    fromOld: 2925,
    fromNow: 2486,
    discount: "-15% OFF",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=80",
  },
  {
    tag: "Top deals",
    title: "Around Morocco (Guided tour/4 Stars Superior Hotels)",
    days: "8 days",
    rating: 4.7,
    reviews: 95,
    fromOld: 2575,
    fromNow: 1803,
    discount: "-30% OFF",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=80",
  },
  {
    tag: "Top deals",
    title: "9D Splendid Japan with Nagoya (private hotel rooms)",
    days: "9 days",
    rating: 4.5,
    reviews: 325,
    fromOld: 3798,
    fromNow: 1899,
    discount: "-50% OFF",
    image:
      "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&w=1600&q=80",
  },
  {
    tag: "Top deals",
    title: "Vietnam 10-Day South-to-North Cultural Odyssey",
    days: "10 days",
    rating: 4.5,
    reviews: 214,
    fromOld: 890,
    fromNow: 605,
    discount: "-32% OFF",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600&q=80",
  },
]
export type Moment = {
  id: string
  name: string
  avatarLetter: string
  kind: "image" | "video"
  src: string
  poster?: string
  slug: string          // 👈 where it should navigate
  caption?: string      // bottom caption like the real site
}

export const travelerMoments: Moment[] = [
  {
    id: "m1",
    name: "Holiday",
    avatarLetter: "H",
    kind: "video",
    src: "https://www.youtube.com/shorts/iP-Iecaorgs",
    poster: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1600&q=80",
    slug: "taj-mahal-and-wildlife",
    caption: "Immortal Egypt • GEM visit • 5 stars...",
  },
  {
    id: "m2",
    name: "Kathrin",
    avatarLetter: "K",
    kind: "image",
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80",
    slug: "europe-jewel",
    caption: "Bestseller tour • Italy with Nepal...",
  },
  {
    id: "m3",
    name: "Dilimar",
    avatarLetter: "D",
    kind: "video",
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    poster: "https://images.unsplash.com/photo-1526481280695-3c687fd643ed?auto=format&fit=crop&w=1600&q=80",
    slug: "around-morocco",
    caption: "Paros, Naxos, Santorini & Milos...",
  },
  {
    id: "m4",
    name: "Lisa",
    avatarLetter: "L",
    kind: "image",
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    slug: "pharaohs-nile-cruise",
    caption: "4 Days Mini Golden Triangle India...",
  },
]


export const popularDestinations = [
  { name: "Europe", tours: "50,000+ Tours", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34" },
  { name: "Asia", tours: "30,000+ Tours", image: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c" },
  { name: "Africa", tours: "15,000+ Tours", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da" },
  { name: "Latin America", tours: "12,000+ Tours", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" },
  { name: "Oceania", tours: "8,000+ Tours", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470" },
]
export const spotlight = [
  {
    title: "Top 10 trips for 2026",
    tag: "Inspiration",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  },
  {
    title: "How to travel smarter in 2025",
    tag: "Guide",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  },
  {
    title: "Best small-group adventures",
    tag: "Adventure",
    image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1",
  },
]
export const megaDestinations = [
  {
    title: "Europe",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1600&q=80",
    links: [
      ["Amalfi Coast", "Eastern Europe", "France", "Greece", "Ireland", "Norway", "Portugal & Spain", "Sicily", "Turkey"],
      ["Austria", "England", "Germany", "Greek Islands", "Italy", "Poland", "Scandinavia", "Spain", "Tuscany"],
      ["Croatia", "Finland", "Great Britain & UK", "Iceland", "Netherlands", "Portugal", "Scotland", "Switzerland"],
    ],
  },
  {
    title: "Africa",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1600&q=80",
    links: [
      ["Egypt", "Namibia"],
      ["Kenya", "South Africa"],
      ["Morocco", "Tanzania"],
    ],
  },
  {
    title: "Asia",
    image:
      "https://images.unsplash.com/photo-1526481280695-3c687fd643ed?auto=format&fit=crop&w=1600&q=80",
    links: [
      ["Bali", "China", "India", "Japan", "Nepal", "Sri Lanka"],
      ["Bhutan", "Georgia", "Indonesia", "Jordan", "South Korea", "Thailand"],
      ["Cambodia", "Holy Land", "Israel", "Malaysia", "Southeast Asia", "Vietnam"],
    ],
  },
  {
    title: "Latin America",
    image:
      "https://images.unsplash.com/photo-1533587851505-15ce70e1e7f1?auto=format&fit=crop&w=1600&q=80",
    links: [
      ["Argentina", "Colombia", "Machu Picchu", "Patagonia"],
      ["Brazil", "Costa Rica", "Mexico", "Peru"],
      ["Chile", "Ecuador", "Panama", "South America"],
    ],
  },
  {
    title: "Australia/Oceania",
    image:
      "https://images.unsplash.com/photo-1506973035872-a4f23ef3c14e?auto=format&fit=crop&w=1600&q=80",
    links: [
      ["Australia"],
      ["Great Barrier Reef"],
      ["New Zealand"],
    ],
  },
]





import { tours } from "@/data/tours"
import { notFound } from "next/navigation"



function money(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n)
  
}

export default function TourPage({ params }: { params: { slug: string } }) {
  const tour = tours.find((t) => t.slug === params.slug) ?? tours[0]
  const discount = tour.discountPercent ?? (tour.oldPrice ? Math.round((1 - tour.price / tour.oldPrice) * 100) : null)
    
  if (!tour) {
    return notFound()
  }
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-8">
        {/* Breadcrumb */}
        <div className="text-sm text-slate-500">Home / Tours / {tour.title}</div>

        {/* Title row */}
        <div className="mt-4">
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{tour.title}</h1>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            {tour.badge && (
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-extrabold text-blue-700 ring-1 ring-blue-100">
                {tour.badge}
              </span>
            )}
            <div className="text-sm font-semibold text-slate-700">
              {tour.rating.toFixed(1)} <span className="text-amber-500">★★★★★</span>
              <span className="ml-2 text-slate-500">{tour.reviewsCount} reviews</span>
            </div>
            <div className="text-sm text-slate-600">
              <span className="font-extrabold">{tour.durationDays} days</span> • {tour.startEnd}
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px]">
          {/* LEFT */}
          <div className="space-y-8">
            {/* Gallery mosaic */}
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12 md:col-span-5">
                <div className="overflow-hidden rounded-2xl ring-1 ring-slate-200">
                  <img src={tour.images[0]} alt="" className="h-[420px] w-full object-cover" />
                </div>
              </div>
              <div className="col-span-12 md:col-span-7 grid grid-cols-2 gap-4">
                <div className="overflow-hidden rounded-2xl ring-1 ring-slate-200">
                  <img src={tour.images[1]} alt="" className="h-[200px] w-full object-cover" />
                </div>
                <div className="overflow-hidden rounded-2xl ring-1 ring-slate-200">
                  <img src={tour.images[2]} alt="" className="h-[200px] w-full object-cover" />
                </div>
                <div className="col-span-2 relative overflow-hidden rounded-2xl ring-1 ring-slate-200">
                  <img src={tour.images[3]} alt="" className="h-[200px] w-full object-cover" />
                  <button className="tap absolute right-3 top-3 rounded-xl bg-white/90 px-3 py-2 text-sm font-extrabold shadow-sm ring-1 ring-slate-200 hover:bg-white">
                    View all
                  </button>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
              <div className="flex flex-wrap gap-2 border-b border-slate-200 p-3">
                {["Overview", "Itinerary", "Map", "Reviews"].map((t) => (
                  <a key={t} href={`#${t.toLowerCase()}`} className="rounded-xl px-4 py-2 text-sm font-extrabold text-slate-700 hover:bg-slate-50">
                    {t}
                  </a>
                ))}
              </div>

              {/* Overview */}
              <section id="overview" className="p-6">
                <h2 className="text-lg font-extrabold">Overview</h2>
                <p className="mt-2 text-slate-600">
                  UI-only detail page. Swap this text with your real tour description. Keep it scannable.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {tour.highlights.map((h) => (
                    <div key={h} className="rounded-xl bg-slate-50 px-4 py-3 text-sm font-extrabold text-slate-700 ring-1 ring-slate-200">
                      {h}
                    </div>
                  ))}
                </div>
              </section>

              {/* Itinerary */}
              <section id="itinerary" className="border-t border-slate-200 p-6">
                <h2 className="text-lg font-extrabold">Itinerary</h2>
                <div className="mt-4 space-y-4">
                  {tour.itinerary.map((d) => (
                    <div key={d.day} className="rounded-2xl border border-slate-200 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-sm font-bold text-slate-500">Day {d.day}</div>
                          <div className="text-base font-extrabold">{d.title}</div>
                        </div>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-600">
                          Included
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-slate-600">{d.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Map (static) */}
              <section id="map" className="border-t border-slate-200 p-6">
                <h2 className="text-lg font-extrabold">Map</h2>
                <p className="mt-2 text-sm text-slate-600">Static map preview (template style).</p>

                <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-slate-200">
                  <div className="relative">
                    <img src={tour.mapImage} alt="" className="h-[320px] w-full object-cover" />
                    <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                      {tour.pinnedPlaces.map((p) => (
                        <span key={p} className="rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-slate-700 ring-1 ring-slate-200">
                          📍 {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Reviews */}
              <section id="reviews" className="border-t border-slate-200 p-6">
                <h2 className="text-lg font-extrabold">Reviews</h2>
                <div className="mt-3 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-extrabold text-slate-700">Average rating</div>
                    <div className="text-sm font-extrabold">{tour.rating.toFixed(1)} / 5</div>
                  </div>
                  <div className="mt-2 text-sm text-slate-600">
                    Add review cards here (avatar, name, date, stars, text).
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* RIGHT sticky booking */}
          <aside className="lg:sticky lg:top-24 h-fit">
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <div className="flex items-start justify-between gap-3">
                <div>
                  {tour.oldPrice && <div className="text-sm text-slate-400 line-through">{money(tour.oldPrice)}</div>}
                  <div className="mt-1 text-3xl font-extrabold">{money(tour.price)}</div>
                  <div className="text-sm text-slate-500">per person</div>
                </div>

                {discount !== null && (
                  <div className="rounded-full bg-rose-50 px-3 py-1 text-xs font-extrabold text-rose-600 ring-1 ring-rose-100">
                    -{discount}%
                  </div>
                )}
              </div>

              <div className="mt-5 space-y-3">
                <div className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-extrabold text-slate-700">
                  📅 Select Date
                </div>
                <div className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-extrabold text-slate-700">
                  👥 2 Adults
                </div>

                <button className="tap mt-2 w-full rounded-2xl bg-sky-700 px-4 py-3 text-sm font-extrabold text-white hover:bg-sky-800">
                  Check Availability
                </button>

                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>Best price guarantee</span>
                  <button className="tap rounded-xl border border-slate-200 px-3 py-2 text-slate-700 hover:bg-slate-50">
                    ♡
                  </button>
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600 ring-1 ring-slate-200">
                UI-only booking widget. Connect to real availability later.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

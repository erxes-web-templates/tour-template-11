"use client"

import { useMemo, useState } from "react"
import FiltersDrawer from "@/app/search/FiltersDrawer"
import { filters, results } from "@/data/search"
import { useSearchParams } from "next/navigation"


function money(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n)
}

export default function SearchPage() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [sort, setSort] = useState("Recommended")
  const searchParams = useSearchParams()

    const to = searchParams.get("to")
    const date = searchParams.get("date")
    const adults = searchParams.get("adults")
    const children = searchParams.get("children")


  const countLabel = useMemo(() => `${results.length} tours found`, [])

  const FiltersContent = (
    <div className="space-y-6">
      {Object.entries(filters).map(([title, items]) => (
        <div key={title}>
          <div className="mb-2 text-sm font-extrabold capitalize text-slate-800">{title}</div>
          <div className="space-y-2">
            {items.map((i) => (
              <label key={i} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <input type="checkbox" className="accent-sky-600" />
                {i}
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  )

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Mobile sticky bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <button
            onClick={() => setDrawerOpen(true)}
            className="tap rounded-2xl bg-slate-900 px-5 py-3 text-sm font-extrabold text-white hover:bg-black"
          >
            Filters
          </button>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold"
          >
            <option>Recommended</option>
            <option>Price (low → high)</option>
            <option>Price (high → low)</option>
            <option>Duration</option>
          </select>
        </div>
      </div>

      {/* Drawer */}
      <FiltersDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        {FiltersContent}
        <div className="mt-6">
          <button
            onClick={() => setDrawerOpen(false)}
            className="tap w-full rounded-2xl bg-sky-700 px-5 py-3 text-sm font-extrabold text-white hover:bg-sky-800"
          >
            Apply filters
          </button>
        </div>
      </FiltersDrawer>

      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* Desktop filters */}
        <aside className="hidden lg:block space-y-6 lg:sticky lg:top-24 h-fit">
          <h2 className="text-lg font-extrabold">Filters</h2>
          {FiltersContent}
        </aside>

        
        {/* Results */}
        <main className="pb-20 lg:pb-0">
          <div className="mb-6 flex items-center justify-between gap-3">
            <h1 className="text-2xl font-extrabold">{countLabel}</h1>

            {/* Desktop sort */}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="hidden lg:block rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold"
            >
              <option>Recommended</option>
              <option>Price (low → high)</option>
              <option>Price (high → low)</option>
              <option>Duration</option>
            </select>
          </div>

          <div className="space-y-6">
            {results.map((r) => (
              <article
                key={r.title}
                className="fade-up grid gap-6 rounded-3xl ring-1 ring-slate-200 p-5 md:grid-cols-[220px_1fr] transition hover:shadow-md hover:-translate-y-[2px]"
              >
                <img src={r.image} alt="" className="h-[160px] w-full rounded-2xl object-cover" />

                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-extrabold">{r.title}</h3>
                    <div className="mt-2 text-sm text-slate-600">
                      {r.days} • ⭐ {r.rating} ({r.reviews} reviews)
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-xs text-slate-500">From</div>
                      <div className="text-xl font-extrabold">
                        {money(r.price)} <span className="text-sm font-normal text-slate-500">per person</span>
                      </div>
                    </div>

                    <button className="tap rounded-2xl bg-sky-700 px-6 py-3 text-sm font-extrabold text-white hover:bg-sky-800">
                      View tour
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}

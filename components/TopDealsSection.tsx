"use client"

import { useMemo, useRef, useState } from "react"
import { dealCards, dealChips } from "@/data/home"
import type { DealCard } from "@/data/home"


function money(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n)
}

export default function TopDealsSection() {
  const chips = useMemo(() => ["Top deals", ...dealChips], [])
  const [active, setActive] = useState(chips[0])
  const scrollerRef = useRef<HTMLDivElement>(null)

  const filtered: DealCard[] = useMemo(() => {
  if (active === "Top deals") return dealCards
  return dealCards.filter((d) => d.tag === active)
}, [active])


  const scrollByCards = (dir: "left" | "right") => {
    const el = scrollerRef.current
    if (!el) return
    const amount = 340 // scroll step
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" })
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      {/* Header row (chips + arrows + view all) */}
      <div className="flex items-center gap-3">
        {/* Chips */}
        <div className="flex flex-1 items-center gap-3 overflow-x-auto no-scrollbar py-1">
          {chips.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={[
                "whitespace-nowrap rounded-full px-5 py-2 text-sm font-extrabold ring-1 transition",
                active === c
                  ? "bg-slate-900 text-white ring-slate-900"
                  : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50",
              ].join(" ")}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Arrows + View all */}
        <div className="hidden items-center gap-2 sm:flex">
          <button
            onClick={() => scrollByCards("left")}
            className="rounded-full bg-white p-2 ring-1 ring-slate-200 hover:bg-slate-50"
            aria-label="Scroll left"
          >
            ‹
          </button>
          <button
            onClick={() => scrollByCards("right")}
            className="rounded-full bg-white p-2 ring-1 ring-slate-200 hover:bg-slate-50"
            aria-label="Scroll right"
          >
            ›
          </button>

          <button className="whitespace-nowrap rounded-full bg-sky-50 px-5 py-2 text-sm font-extrabold text-sky-700 ring-1 ring-sky-100 hover:bg-sky-100">
            View all deals
          </button>
        </div>
      </div>

      {/* Cards row (horizontal like TourRadar) */}
      <div
        ref={scrollerRef}
        className="mt-6 flex gap-6 overflow-x-auto pb-2 no-scrollbar scroll-smooth"
      >
        {filtered.map((c) => (

          <article key={c.title} className="min-w-[270px] max-w-[270px]">
            <div className="group">
              <div className="relative overflow-hidden rounded-3xl ring-1 ring-slate-200">
                <img
                  src={c.image}
                  alt=""
                  className="h-[170px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />

                <div className="absolute left-3 top-3 rounded-full bg-rose-600 px-3 py-1 text-xs font-extrabold text-white">
                  {c.discount}
                </div>

                <button className="absolute right-3 top-3 rounded-full bg-white/95 p-2 text-slate-700 ring-1 ring-slate-200 hover:bg-white">
                  ♡
                </button>
              </div>

              <h3 className="mt-3 line-clamp-2 text-sm font-extrabold leading-snug">
                {c.title}
              </h3>

              <div className="mt-2 text-xs text-slate-600">
                {c.days} • <span className="font-bold">{c.rating.toFixed(1)}</span> ★{" "}
                <span className="text-slate-500">({c.reviews})</span>
              </div>

              <div className="mt-3 text-xs text-slate-500">From</div>
              <div className="mt-1">
                <span className="mr-2 text-sm text-rose-600 line-through">{money(c.fromOld)}</span>
                <span className="text-lg font-extrabold">{money(c.fromNow)}</span>{" "}
                <span className="text-xs text-slate-500">per person</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Mobile bottom actions (optional, like real sites hide arrows) */}
      <div className="mt-4 flex items-center justify-between sm:hidden">
        <div className="flex items-center gap-2">
          <button onClick={() => scrollByCards("left")} className="rounded-full bg-white p-2 ring-1 ring-slate-200">‹</button>
          <button onClick={() => scrollByCards("right")} className="rounded-full bg-white p-2 ring-1 ring-slate-200">›</button>
        </div>
        <button className="rounded-full bg-sky-50 px-5 py-2 text-sm font-extrabold text-sky-700 ring-1 ring-sky-100">
          View all deals
        </button>
      </div>
    </section>
  )
}

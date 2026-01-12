"use client"

import { useState } from "react"
import SearchBar from "@/components/SearchBar"
import { dealCards, dealChips } from "@/data/home"

export default function HeroSwitcher() {
  const [view, setView] = useState<"search" | "deals">("search")

  return (
    <div className="mt-8">
      {/* Toggle buttons */}
      <div className="mb-6 flex justify-center gap-2">
        <button
          onClick={() => setView("search")}
          className={[
            "rounded-full px-6 py-2 text-sm font-extrabold ring-1 transition",
            view === "search"
              ? "bg-sky-700 text-white ring-sky-700"
              : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50",
          ].join(" ")}
        >
          Search
        </button>

        <button
          onClick={() => setView("deals")}
          className={[
            "rounded-full px-6 py-2 text-sm font-extrabold ring-1 transition",
            view === "deals"
              ? "bg-sky-700 text-white ring-sky-700"
              : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50",
          ].join(" ")}
        >
          Top Deals
        </button>
      </div>

      {/* Content switch */}
      {view === "search" && (
        <div className="fade-up">
          <SearchBar />
        </div>
      )}

      {view === "deals" && (
        <div className="fade-up">
          {/* Deal chips */}
          <div className="mb-6 flex flex-wrap items-center gap-3 justify-center">
            {dealChips.map((c) => (
              <button
                key={c}
                className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {c}
              </button>
            ))}
          </div>

          {/* Deal preview cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dealCards.slice(0, 3).map((c) => (
              <article
                key={c.title}
                className="rounded-3xl ring-1 ring-slate-200 p-4 transition hover:shadow-md hover:-translate-y-[2px]"
              >
                <img
                  src={c.image}
                  alt=""
                  className="mb-3 h-[160px] w-full rounded-2xl object-cover"
                />
                <h3 className="text-sm font-extrabold">{c.title}</h3>
                <div className="mt-2 text-xs text-slate-600">
                  {c.days} • ⭐ {c.rating}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

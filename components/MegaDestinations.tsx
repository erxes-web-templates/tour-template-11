"use client"

import { useState } from "react"
import { megaDestinations } from "@/data/home"

export default function MegaDestinations() {
  // UI-only toggle (changes pill active state)
  const [modeByTitle, setModeByTitle] = useState<Record<string, "all" | "deals">>({})

  return (
    <section className="mx-auto max-w-6xl px-4 pb-20">
      <h2 className="mb-6 text-3xl font-extrabold tracking-tight">Popular destinations</h2>

      <div className="space-y-10 grid grid-cols-2 gap-4">
        {megaDestinations.map((c) => {
          const mode = modeByTitle[c.title] ?? "all"

          return (
            <div key={c.title} className="space-y-5 ">
              {/* Banner */}
              <div className="relative overflow-hidden rounded-2xl ring-1 ring-slate-200 ">
                <img src={c.image} alt="" className="h-[92px] w-full object-cover sm:h-[110px]" />
                <div className="absolute inset-0 bg-black/30" />

                <div className="absolute inset-0 flex items-center justify-between px-5 sm:px-7 ">
                  <div className="text-2xl font-extrabold text-white sm:text-3xl">{c.title}</div>

                  <div className="flex items-center gap-2 ">
                    <Pill
                      active={mode === "all"}
                      onClick={() => setModeByTitle((p) => ({ ...p, [c.title]: "all" }))}
                      label="All Adventures"
                    />
                    <Pill
                      active={mode === "deals"}
                      onClick={() => setModeByTitle((p) => ({ ...p, [c.title]: "deals" }))}
                      label="Deals"
                    />
                  </div>
                </div>
              </div>

              {/* Links grid (3 columns like screenshot) */}
              <div className="grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                {c.links.map((col, idx) => (
                  <ul key={idx} className="space-y-2">
                    {col.map((item) => (
                      <li key={item}>
                        <a
                          href="#"
                          className="text-sm font-semibold text-slate-700 hover:text-sky-700"
                        >
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function Pill({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={[
        "rounded-full px-4 py-2 text-xs font-extrabold ring-1 transition",
        active
          ? "bg-white/95 text-slate-900 ring-white/60"
          : "bg-white/10 text-white ring-white/40 hover:bg-white/20",
      ].join(" ")}
    >
      {label}
    </button>
  )
}

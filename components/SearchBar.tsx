"use client"

import { useRouter } from "next/navigation"

import { useMemo, useState } from "react"
import { Popover } from "@/components/ui/Popover"
import { destinationOptions } from "@/data/home"

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

function moneyLabel(label: string) {
  return label.replace(/\s+/g, " ").trim()
}

function isDesktop() {
  if (typeof window === "undefined") return false
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches
}

function useHoverTimers() {
  let t: ReturnType<typeof setTimeout> | null = null
  const cancel = () => {
    if (t) clearTimeout(t)
    t = null
  }
  const closeLater = (fn: () => void, delay = 120) => {
    cancel()
    t = setTimeout(fn, delay)
  }
  return { cancel, closeLater }
}

export default function SearchBar() {
  const [open, setOpen] = useState<"dest" | "date" | "people" | null>(null)

  const [destination, setDestination] = useState("")
  const [dateLabel, setDateLabel] = useState("Anytime")
  const router = useRouter()


  // people
  const [tmpAdults, setTmpAdults] = useState(2)
  const [tmpChildren, setTmpChildren] = useState(0)
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)

  const hoverTimers = useHoverTimers()

  const openIfDesktop = (key: "dest" | "date" | "people") => {
    if (!isDesktop()) return
    hoverTimers.cancel()
    setOpen(key)
  }

  const closeIfDesktopLater = () => {
    if (!isDesktop()) return
    hoverTimers.closeLater(() => setOpen(null))
  }

  const cancelCloseIfDesktop = () => {
    if (!isDesktop()) return
    hoverTimers.cancel()
  }

  const peopleLabel = useMemo(() => {
    const total = adults + children
    if (total <= 0) return "Who is travelling?"
    if (children === 0) return `${adults} Adult${adults > 1 ? "s" : ""}`
    return `${adults} Adult${adults > 1 ? "s" : ""}, ${children} Child${children > 1 ? "ren" : ""}`
  }, [adults, children])

  const years = [2026, 2027, 2028]

  return (
    <div className="w-full">
      <div className="flex w-full flex-col overflow-visible rounded-[28px] bg-white shadow-sm ring-1 ring-slate-200 sm:flex-row">
        {/* Destination */}
        <div className="flex-1 px-4 py-3 sm:px-5 sm:py-4">
          <Popover
            open={open === "dest"}
            onClose={() => setOpen(null)}
            onAnchorEnter={() => openIfDesktop("dest")}
            onAnchorLeave={closeIfDesktopLater}
            onPanelEnter={cancelCloseIfDesktop}
            onPanelLeave={closeIfDesktopLater}
            anchor={
              <button
                type="button"
                onClick={() => {
                  if (isDesktop()) return
                  setOpen(open === "dest" ? null : "dest")
                }}
                className="flex w-full items-center gap-3 text-left"
              >
                <span className="text-slate-400">📍</span>
                <div className="flex-1">
                  <div className="text-xs font-semibold text-slate-500">Destination</div>
                  <div className="text-sm font-extrabold text-slate-800">{destination ? destination : "Where to?"}</div>
                </div>
                <span className="text-slate-400">▾</span>
              </button>
            }
          >
            <div className="p-3">
              <div className="px-2 pb-2">
                <input
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Search destination..."
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold outline-none focus:border-sky-400"
                />
              </div>

              <div className="max-h-[320px] overflow-auto rounded-xl">
                {destinationOptions
                  .filter((d) => d.label.toLowerCase().includes(destination.toLowerCase() || ""))
                  .map((d) => (
                    <button
                      key={d.label}
                      onClick={() => {
                        setDestination(d.label)
                        setOpen(null)
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm hover:bg-slate-50"
                    >
                      <span className="font-semibold text-slate-800">{d.label}</span>
                      <span className="text-xs text-slate-500">{d.type}</span>
                    </button>
                  ))}
              </div>
            </div>
          </Popover>
        </div>

        <div className="hidden w-px bg-slate-200 sm:block" />

        {/* Date */}
        <div className="flex-1 px-4 py-3 sm:px-5 sm:py-4">
          <Popover
            open={open === "date"}
            onClose={() => setOpen(null)}
            onAnchorEnter={() => openIfDesktop("date")}
            onAnchorLeave={closeIfDesktopLater}
            onPanelEnter={cancelCloseIfDesktop}
            onPanelLeave={closeIfDesktopLater}
            panelClassName="absolute left-0 top-[calc(100%+10px)] z-50 w-[min(680px,92vw)] rounded-2xl bg-white shadow-lg ring-1 ring-slate-200"
            anchor={
              <button
                type="button"
                onClick={() => {
                  if (isDesktop()) return
                  setOpen(open === "date" ? null : "date")
                }}
                className="flex w-full items-center gap-3 text-left"
              >
                <span className="text-slate-400">📅</span>
                <div className="flex-1">
                  <div className="text-xs font-semibold text-slate-500">When?</div>
                  <div className="text-sm font-extrabold text-slate-800">{dateLabel}</div>
                </div>
                <span className="text-slate-400">▾</span>
              </button>
            }
          >
            <div className="p-4">
              <div className="flex items-center justify-between">
                <div className="text-sm font-extrabold text-slate-800">Departure month</div>
                <button
                  onClick={() => {
                    setDateLabel("Anytime")
                    setOpen(null)
                  }}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-slate-200"
                >
                  Clear
                </button>
              </div>

              <div className="mt-4 space-y-6">
                {years.map((y) => (
                  <div key={y}>
                    <div className="mb-2 text-sm font-extrabold text-slate-700">{y}</div>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
                      {MONTHS.map((m) => {
                        const label = `${m} ${y}`
                        return (
                          <button
                            key={label}
                            onClick={() => {
                              setDateLabel(label)
                              setOpen(null)
                            }}
                            className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50"
                          >
                            {m}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Popover>
        </div>

        <div className="hidden w-px bg-slate-200 sm:block" />

        {/* People */}
        <div className="flex-1 px-4 py-3 sm:px-5 sm:py-4">
          <Popover
            open={open === "people"}
            onClose={() => setOpen(null)}
            onAnchorEnter={() => openIfDesktop("people")}
            onAnchorLeave={closeIfDesktopLater}
            onPanelEnter={cancelCloseIfDesktop}
            onPanelLeave={closeIfDesktopLater}
            panelClassName="absolute left-0 top-[calc(100%+10px)] z-50 w-[min(420px,92vw)] rounded-2xl bg-white shadow-lg ring-1 ring-slate-200"
            anchor={
              <button
                type="button"
                onClick={() => {
                  if (isDesktop()) return
                  setTmpAdults(adults)
                  setTmpChildren(children)
                  setOpen(open === "people" ? null : "people")
                }}
                className="flex w-full items-center gap-3 text-left"
              >
                <span className="text-slate-400">👥</span>
                <div className="flex-1">
                  <div className="text-xs font-semibold text-slate-500">Guests</div>
                  <div className="text-sm font-extrabold text-slate-800">{moneyLabel(peopleLabel)}</div>
                </div>
                <span className="text-slate-400">▾</span>
              </button>
            }
          >
            <div className="p-4">
              <div className="text-sm font-extrabold text-slate-800">Who is travelling?</div>

              <div className="mt-4 space-y-3">
                <RowCounter
                  label="Adults"
                  sub="Age 18+"
                  value={tmpAdults}
                  onDec={() => setTmpAdults((v) => Math.max(1, v - 1))}
                  onInc={() => setTmpAdults((v) => Math.min(20, v + 1))}
                />
                <RowCounter
                  label="Children"
                  sub="Age 0–17"
                  value={tmpChildren}
                  onDec={() => setTmpChildren((v) => Math.max(0, v - 1))}
                  onInc={() => setTmpChildren((v) => Math.min(20, v + 1))}
                />
              </div>

              <div className="mt-4 flex items-center justify-end gap-2">
                <button onClick={() => setOpen(null)} className="rounded-xl px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100">
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setAdults(tmpAdults)
                    setChildren(tmpChildren)
                    setOpen(null)
                  }}
                  className="rounded-xl bg-sky-700 px-5 py-2 text-sm font-extrabold text-white hover:bg-sky-800"
                >
                  Apply
                </button>
              </div>
            </div>
          </Popover>
        </div>

        {/* Search button */}
        <div className="px-4 pb-4 sm:px-4 sm:py-3 sm:pb-3">
          <button
  onClick={() => {
    const params = new URLSearchParams()

    if (destination) params.set("to", destination)
    if (dateLabel && dateLabel !== "Anytime") params.set("date", dateLabel)
    params.set("adults", String(adults))
    params.set("children", String(children))

    router.push(`/search?${params.toString()}`)
  }}
  className="w-full rounded-2xl bg-sky-700 px-6 py-3 text-sm font-extrabold text-white hover:bg-sky-800 sm:w-auto"
>
  🔎 Search
</button>

        </div>
      </div>
    </div>
  )
}

function RowCounter({
  label,
  sub,
  value,
  onDec,
  onInc,
}: {
  label: string
  sub: string
  value: number
  onDec: () => void
  onInc: () => void
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3">
      <div>
        <div className="text-sm font-extrabold text-slate-800">{label}</div>
        <div className="text-xs font-semibold text-slate-500">{sub}</div>
      </div>

      <div className="flex items-center gap-2">
        <button onClick={onDec} className="h-10 w-10 rounded-full bg-slate-100 text-lg font-extrabold hover:bg-slate-200">
          −
        </button>
        <div className="w-8 text-center text-sm font-extrabold">{value}</div>
        <button onClick={onInc} className="h-10 w-10 rounded-full bg-slate-100 text-lg font-extrabold hover:bg-slate-200">
          +
        </button>
      </div>
    </div>
  )
}

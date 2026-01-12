import Link from "next/link"
import { travelerMoments } from "@/data/home"

export default function TravelerMoments() {
  const [a, b, c, d] = travelerMoments

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-3xl font-extrabold tracking-tight">Traveler Moments</h2>

        <div className="flex items-center gap-2">
          <button className="rounded-full bg-slate-100 p-3 hover:bg-slate-200">‹</button>
          <button className="rounded-full bg-slate-100 p-3 hover:bg-slate-200">›</button>
          <button className="rounded-full bg-sky-50 px-6 py-3 text-sm font-extrabold text-sky-700 ring-1 ring-sky-100 hover:bg-sky-100">
            See More
          </button>
        </div>
      </div>

      {/* Mosaic like real site */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <MomentTile moment={a} className="h-[420px] lg:h-[520px]" />
        <div className="grid gap-6">
          <MomentTile moment={b} className="h-[200px] lg:h-[248px]" />
          <MomentTile moment={c} className="h-[200px] lg:h-[248px]" />
        </div>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <MomentTile moment={d} className="h-[220px]" />
      </div>
    </section>
  )
}

function MomentTile({
  moment,
  className = "",
}: {
  moment: {
    name: string
    avatarLetter: string
    kind: "image" | "video"
    src: string
    poster?: string
    slug: string
    caption?: string
  }
  className?: string
}) {
  return (
    <Link
      href={`/tours/${moment.slug}`}
      className={`group relative block overflow-hidden rounded-[28px] ring-1 ring-slate-200 ${className}`}
    >
      {/* Media */}
      {moment.kind === "video" ? (
        <video
          className="h-full w-full object-cover"
          src={moment.src}
          poster={moment.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      ) : (
        <img src={moment.src} alt="" className="h-full w-full object-cover" />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />

      {/* Top-left user chip */}
      <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-2 text-xs font-extrabold text-slate-800 ring-1 ring-slate-200">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-amber-400 text-white">
          {moment.avatarLetter}
        </span>
        {moment.name}
      </div>

      {/* Play icon for video */}
      {moment.kind === "video" && (
        <div className="absolute inset-0 grid place-items-center">
          <div className="rounded-full bg-black/35 p-4 ring-1 ring-white/30 transition group-hover:bg-black/45">
            <span className="text-white text-xl">▶</span>
          </div>
        </div>
      )}

      {/* Bottom caption bar like real site */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-2xl bg-black/35 px-4 py-3 text-xs font-bold text-white ring-1 ring-white/15">
        <span className="line-clamp-1">{moment.caption ?? "View tour"}</span>
        <span className="text-base">→</span>
      </div>
    </Link>
  )
}

import { spotlight } from "@/data/home"

export default function Spotlight() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-3xl font-extrabold">Spotlight</h2>
        <button className="rounded-full bg-sky-50 px-5 py-2 text-sm font-bold text-sky-700 ring-1 ring-sky-100 hover:bg-sky-100">
          View all
        </button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {spotlight.map((s) => (
          <div key={s.title} className="group overflow-hidden rounded-[28px] ring-1 ring-slate-200">
            <img
              src={s.image}
              alt=""
              className="h-[220px] w-full object-cover transition-transform group-hover:scale-105"
            />
            <div className="p-5">
              <span className="text-xs font-bold text-sky-700">{s.tag}</span>
              <h3 className="mt-2 text-lg font-extrabold">{s.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

import { navLinks, topStats } from "@/data/home"

export default function Header() {
  return (
    <>
      {/* Top utility bar */}
      <div className="border-b border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-2 px-4 py-2 text-xs font-semibold text-slate-600">
          {topStats.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>

      {/* Navbar */}
      <header className="bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5">
          <div className="text-2xl font-extrabold tracking-tight text-sky-800">tourradar</div>

          <nav className="hidden items-center gap-6 text-sm font-extrabold text-slate-700 md:flex">
            {navLinks.map((l) => (
              <a
                key={l}
                href="#"
                className={
                  l === "Mega Sale"
                    ? "rounded-full bg-rose-50 px-4 py-2 text-rose-700 ring-1 ring-rose-100 hover:bg-rose-100"
                    : "hover:text-slate-900"
                }
              >
                {l}
              </a>
            ))}
            <a className="text-sky-700 hover:text-sky-900" href="#">
              Get app
            </a>
          </nav>

          <div className="flex items-center gap-3 text-slate-700">
            <button className="rounded-full p-2 hover:bg-slate-100" aria-label="Language">
              🌐
            </button>
            <button className="rounded-full p-2 hover:bg-slate-100" aria-label="Wishlist">
              ♡
            </button>
            <button className="rounded-full p-2 hover:bg-slate-100" aria-label="Account">
              👤
            </button>
          </div>
        </div>
      </header>
    </>
  )
}

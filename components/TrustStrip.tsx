export default function TrustStrip() {
  return (
    <section className="border-y border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          "Verified traveler reviews",
          "Secure booking",
          "Best price guarantee",
          "24/7 customer support",
        ].map((t) => (
          <div key={t} className="text-center text-sm font-bold text-slate-700">
            ✅ {t}
          </div>
        ))}
      </div>
    </section>
  )
}

export default function AppPromo() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[28px] bg-slate-50 p-8 ring-1 ring-slate-200">
          <div className="text-2xl font-extrabold">Get the app</div>
          <p className="mt-2 text-sm text-slate-600">
            Save tours, compare deals, and manage your bookings anywhere.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-extrabold text-white hover:bg-black">
              App Store
            </button>
            <button className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-extrabold text-white hover:bg-black">
              Google Play
            </button>
          </div>
        </div>

        <div className="rounded-[28px] bg-white p-8 ring-1 ring-slate-200">
          <div className="text-2xl font-extrabold">Why book with us?</div>
          <ul className="mt-4 space-y-3 text-sm font-semibold text-slate-700">
            <li>✅ Verified traveler reviews</li>
            <li>✅ Secure booking</li>
            <li>✅ 24/7 customer support</li>
            <li>✅ Best price guarantee</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

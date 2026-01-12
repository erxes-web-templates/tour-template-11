'use client'
import Header from "@/components/Header"
import SearchBar from "@/components/SearchBar"
import TravelerMoments from "@/components/TravelerMoments"
import AppPromo from "@/components/AppPromo"
import Spotlight from "@/components/Spotlight"
import TrustStrip from "@/components/TrustStrip"
import Footer from "@/components/Footer"
import MegaDestinations from "@/components/MegaDestinations"
import TopDealsSection from "@/components/TopDealsSection"




// function money(n: number) {
//   return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n)
// }

export default function Page() {

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />

      {/* HERO (normal style) */}
      <section className="mx-auto max-w-6xl px-4">
        <div className="rounded-[32px] bg-linear-to-b/decreasing from-red-100 from-5% bg-red-50 to-white px-6 py-10 sm:px-10 sm:py-14">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
              Find your next unforgettable trip
            </h1>
            <p className="mt-4 text-base text-slate-700 sm:text-lg">
              Compare tours, read reviews, and book with confidence.
            </p>
            <div className="mt-8">
              <SearchBar />
            </div>
          </div>
        </div>
      </section>

      <TopDealsSection />

      
      <div className="mt-8">
              <TravelerMoments />
      </div>
      <div className="mt-8">
              <AppPromo />
      </div>
      <MegaDestinations />
      <Spotlight />
      <TrustStrip />
      <Footer />

    </div>

  )
}


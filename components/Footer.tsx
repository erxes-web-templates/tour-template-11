export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <FooterCol title="Destinations" items={["Europe", "Asia", "Africa", "Latin America"]} />
        <FooterCol title="Company" items={["About us", "Careers", "Press", "Blog"]} />
        <FooterCol title="Support" items={["Contact", "FAQ", "Terms", "Privacy"]} />
        <FooterCol title="Follow" items={["Instagram", "Facebook", "YouTube", "Twitter"]} />
      </div>

      <div className="border-t border-slate-800 py-6 text-center text-xs">
        © 2026 Travel Template. All rights reserved.
      </div>
    </footer>
  )
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="mb-4 text-sm font-extrabold text-white">{title}</h4>
      <ul className="space-y-2 text-sm">
        {items.map((i) => (
          <li key={i} className="hover:text-white cursor-pointer">{i}</li>
        ))}
      </ul>
    </div>
  )
}

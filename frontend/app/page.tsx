import { redirect } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";

async function handleSearch(formData: FormData) {
  "use server";
  const query = formData.get("query") as string;
  if (query?.trim()) {
    redirect(`/results?q=${encodeURIComponent(query.trim())}`);
  }
}

export default function HomePage() {
  return (
    <div className="relative z-10 min-h-[100dvh] flex flex-col">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        {/* Hero */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-4">
          <div className="inline-flex items-center gap-2 bg-white border border-[#E5E7EB] rounded-full px-3 py-1 text-[11px] font-sans font-medium text-text-secondary uppercase tracking-widest shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-trust-high animate-pulse" />
            Vinted CZ · PL · SK live
          </div>

          <h1 className="font-syne font-bold text-[52px] sm:text-[64px] leading-none tracking-tighter text-text-primary">
            Skutečné slevy.<br />
            <span className="text-primary">Žádné podvody.</span>
          </h1>

          <p className="font-sans text-[17px] text-text-secondary leading-relaxed max-w-md mx-auto">
            Porovnáváme secondhand ceny na Vinted s maloobchodními cenami
            a zobrazujeme jen opravdové nabídky — seřazené od největší úspory.
          </p>
        </div>

        {/* Search form */}
        <form action={handleSearch} className="w-full max-w-2xl mx-auto flex items-center gap-2">
          <div
            className="
              relative flex-1 flex items-center
              bg-white border border-[#E5E7EB] rounded-full
              shadow-[0_2px_12px_-4px_rgba(0,0,0,0.08)]
              focus-within:border-primary focus-within:shadow-[0_2px_16px_-4px_rgba(26,61,46,0.18)]
              transition-all duration-300
            "
          >
            <span className="absolute left-4 text-text-muted pointer-events-none">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </span>
            <input
              name="query"
              type="text"
              placeholder="Hledat... Nike bunda, Zara šaty, New Balance..."
              className="
                w-full pl-11 pr-4 py-4 bg-transparent
                font-sans text-[15px] text-text-primary placeholder:text-text-muted
                rounded-full outline-none
              "
              autoFocus
            />
          </div>
          <button
            type="submit"
            className="
              flex-shrink-0 bg-primary text-white
              font-syne font-semibold text-sm
              px-6 py-4 rounded-full
              hover:bg-primary-hover
              transition-colors duration-200
              active:scale-[0.97]
            "
          >
            Hledat
          </button>
        </form>

        {/* Quick suggestions */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {["Nike bunda", "Adidas tepláky", "Zara šaty", "New Balance 574", "Levi's džíny"].map((s) => (
            <a
              key={s}
              href={`/results?q=${encodeURIComponent(s)}`}
              className="px-3 py-1 rounded-full text-[12px] font-sans font-medium bg-white border border-[#E5E7EB] text-text-secondary hover:border-primary hover:text-primary transition-colors duration-200"
            >
              {s}
            </a>
          ))}
        </div>

        {/* Value props */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto w-full">
          {[
            { icon: "📊", title: "Reálné srovnání", desc: "Secondhand vs. maloobchod v CZK" },
            { icon: "🛡️", title: "Detekce podvodů", desc: "Podezřelé inzeráty automaticky označíme" },
            { icon: "🔥", title: "Největší slevy první", desc: "Seřazeno od nejlepší nabídky" },
          ].map((item) => (
            <div key={item.title} className="bg-white border border-[#E5E7EB] rounded-2xl p-4 text-center">
              <div className="text-2xl mb-2">{item.icon}</div>
              <h3 className="font-syne font-semibold text-[14px] text-text-primary mb-1">{item.title}</h3>
              <p className="font-sans text-[12px] text-text-secondary">{item.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

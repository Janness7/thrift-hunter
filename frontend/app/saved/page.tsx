import { Navbar } from "@/components/layout/Navbar";

export default function SavedPage() {
  return (
    <div className="relative z-10 min-h-[100dvh]">
      <Navbar />
      <main className="max-w-[1400px] mx-auto px-4 py-16 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full bg-[#F3F4F6] flex items-center justify-center mb-4 text-2xl">
          🔖
        </div>
        <h1 className="font-syne font-bold text-2xl text-text-primary mb-2">Uložená hledání</h1>
        <p className="font-sans text-sm text-text-secondary">
          Přihlas se pro ukládání hledání a získávání upozornění na nové nabídky.
        </p>
      </main>
    </div>
  );
}

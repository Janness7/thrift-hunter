import Link from "next/link";

export function Navbar() {
  return (
    <nav className="sticky top-4 z-40 px-4 mb-8">
      <div
        className="
          max-w-[1400px] mx-auto flex items-center justify-between
          bg-white/80 backdrop-blur-md
          border border-[#E5E7EB] rounded-full
          px-5 py-3
          shadow-[0_2px_16px_-4px_rgba(0,0,0,0.08)]
        "
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="font-fraunces font-bold text-[20px] text-primary leading-none">
            ThriftHunter
          </span>
          <span className="bg-accent text-accent-fg text-[10px] font-syne font-bold px-1.5 py-0.5 rounded-full leading-none">
            BETA
          </span>
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1">
          <Link
            href="/saved"
            className="px-3 py-1.5 rounded-full text-[13px] font-sans font-medium text-text-secondary hover:text-primary hover:bg-[#F3F4F6] transition-colors duration-200"
          >
            Uložené
          </Link>
          <Link
            href="/watchlist"
            className="px-3 py-1.5 rounded-full text-[13px] font-sans font-medium text-text-secondary hover:text-primary hover:bg-[#F3F4F6] transition-colors duration-200"
          >
            Watchlist
          </Link>
          <button
            className="
              ml-2 px-4 py-1.5 rounded-full
              bg-primary text-white text-[13px] font-syne font-semibold
              hover:bg-primary-hover transition-colors duration-200
            "
          >
            Přihlásit
          </button>
        </div>
      </div>
    </nav>
  );
}

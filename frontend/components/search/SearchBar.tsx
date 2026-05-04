"use client";

import { useState, useRef } from "react";
import { Search } from "lucide-react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading?: boolean;
}

export function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) onSearch(value.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative flex items-center w-full max-w-2xl mx-auto"
    >
      <div
        className="
          relative flex-1 flex items-center
          bg-white border border-[#E5E7EB] rounded-full
          shadow-[0_2px_12px_-4px_rgba(0,0,0,0.08)]
          focus-within:border-primary focus-within:shadow-[0_2px_16px_-4px_rgba(26,61,46,0.18)]
          transition-all duration-300 ease-spring
        "
      >
        <Search
          size={18}
          strokeWidth={1.8}
          className="absolute left-4 text-text-muted pointer-events-none"
        />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Hledat... Nike bunda, Zara šaty, New Balance..."
          className="
            w-full pl-11 pr-4 py-3.5 bg-transparent
            font-sans text-[15px] text-text-primary placeholder:text-text-muted
            rounded-full outline-none
          "
          disabled={isLoading}
        />
      </div>
      <button
        type="submit"
        disabled={isLoading || !value.trim()}
        className="
          ml-2 flex-shrink-0 flex items-center gap-2
          bg-primary text-white font-syne font-semibold text-sm
          px-5 py-3.5 rounded-full
          hover:bg-primary-hover
          disabled:opacity-50 disabled:cursor-not-allowed
          transition-all duration-200 ease-spring
          active:scale-[0.97]
        "
      >
        {isLoading ? "Hledám..." : "Hledat"}
      </button>
    </form>
  );
}

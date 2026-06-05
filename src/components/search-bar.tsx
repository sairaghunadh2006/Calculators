"use client";

import * as React from "react";
import { Search, Calculator, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { calculators } from "@/data/calculators";
import { useRouter } from "next/navigation";

export function SearchBar() {
  const [query, setQuery] = React.useState("");
  const [suggestions, setSuggestions] = React.useState<typeof calculators>([]);
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(-1);
  const dropdownRef = React.useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Handle outside clicks to close the dropdown
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Update suggestions on query change
  React.useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      setIsOpen(false);
      return;
    }
    const q = query.toLowerCase();
    const filtered = calculators.filter(
      (calc) =>
        calc.title.toLowerCase().includes(q) ||
        calc.description.toLowerCase().includes(q) ||
        calc.categoryId.toLowerCase().includes(q)
    );
    setSuggestions(filtered.slice(0, 5));
    setIsOpen(filtered.length > 0);
    setActiveIndex(-1);
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeIndex >= 0 && activeIndex < suggestions.length) {
      router.push(`/calculators/${suggestions[activeIndex].id}`);
      setIsOpen(false);
    } else if (suggestions.length > 0) {
      router.push(`/calculators/${suggestions[0].id}`);
      setIsOpen(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  return (
    <div ref={dropdownRef} className="relative w-full max-w-2xl mx-auto z-50">
      <form onSubmit={handleSearchSubmit} className="relative w-full">
        <div className="relative flex items-center w-full h-14 rounded-2xl bg-background/80 backdrop-blur-xl border border-primary/20 shadow-lg shadow-primary/5 focus-within:shadow-primary/20 focus-within:border-primary/50 transition-all duration-300 overflow-hidden">
          <div className="grid place-items-center h-full w-12 text-muted-foreground">
            <Search className="h-5 w-5" />
          </div>
          <Input
            className="peer h-full w-full outline-none text-base bg-transparent border-none ring-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 px-0 placeholder:text-muted-foreground/70"
            type="text"
            id="search"
            placeholder="Search for calculators (e.g., EMI, BMI, GST)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => {
              if (suggestions.length > 0) setIsOpen(true);
            }}
          />
          <button
            type="submit"
            className="h-full px-6 bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            Search
          </button>
        </div>
      </form>

      {/* Suggestion Dropdown */}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 p-2 rounded-2xl bg-background/95 backdrop-blur-xl border border-border shadow-2xl animate-in fade-in duration-200">
          <ul className="space-y-1">
            {suggestions.map((calc, index) => (
              <li
                key={calc.id}
                className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors text-left ${
                  activeIndex === index
                    ? "bg-primary/10 text-primary font-semibold"
                    : "hover:bg-muted"
                }`}
                onClick={() => {
                  router.push(`/calculators/${calc.id}`);
                  setIsOpen(false);
                }}
                onMouseEnter={() => setActiveIndex(index)}
              >
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg shrink-0">
                    <Calculator className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{calc.title}</div>
                    <div className="text-xs text-muted-foreground line-clamp-1">{calc.description}</div>
                  </div>
                </div>
                <div className="text-muted-foreground">
                  <ArrowRight className="h-4 w-4" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

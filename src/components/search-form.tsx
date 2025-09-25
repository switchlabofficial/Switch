"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export function SearchForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [activeMode, setActiveMode] = useState(
    searchParams.get("mode") || "standard"
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!query.trim()) return;
    const currentMode =
      document.querySelector('[data-state="active"]')?.getAttribute("data-value") ||
      activeMode;
    router.push(`/search?q=${encodeURIComponent(query)}&mode=${currentMode}`);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div
        className={cn(
          "relative w-full rounded-full transition-shadow duration-300",
          "focus-within:shadow-[0_0_20px_0px_hsl(var(--primary))]",
          "rainbow-border"
        )}
      >
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Ask anything..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-14 w-full rounded-full border-neutral-800 bg-neutral-900/80 pl-11 pr-28 text-base shadow-lg backdrop-blur-sm focus:border-primary/50"
          aria-label="Search"
        />
        <Button
          type="submit"
          className="absolute right-2 top-1/2 h-10 -translate-y-1/2 rounded-full px-6"
          aria-label="Submit search"
        >
          Search
        </Button>
      </div>
    </form>
  );
}

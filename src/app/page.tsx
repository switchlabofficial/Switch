import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Logo } from "@/components/logo";
import { SearchForm } from "@/components/search-form";
import { SettingsSheet } from "@/components/settings-sheet";
import Link from "next/link";

const trendingSearches = [
  "AI advancements",
  "PWA best practices",
  "Cybersecurity trends",
  "Next.js 15 features",
  "Decentralized web",
];

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-black p-4 selection:bg-primary/20">
      <div className="absolute top-4 right-4 md:top-6 md:right-6">
        <SettingsSheet />
      </div>

      <main className="flex w-full max-w-2xl flex-col items-center justify-center gap-8 text-center">
        <Link href="/" aria-label="Go to homepage">
          <Logo className="h-20 w-20 transform-gpu cursor-pointer transition-transform duration-300 ease-in-out hover:scale-110 hover:drop-shadow-[0_0_15px_hsl(var(--primary))] md:h-24 md:w-24" />
        </Link>

        <SearchForm />

        <Tabs defaultValue="standard" className="w-full max-w-md">
          <TabsList className="grid w-full grid-cols-3 bg-neutral-900">
            <TabsTrigger value="standard">Standard</TabsTrigger>
            <TabsTrigger value="ai">AI-Powered</TabsTrigger>
            <TabsTrigger value="privacy">Privacy</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-sm text-muted-foreground">Trending:</span>
          {trendingSearches.map((term) => (
            <Badge
              key={term}
              variant="outline"
              className="cursor-pointer border-primary/50 text-primary transition-colors hover:bg-primary/10"
            >
              {term}
            </Badge>
          ))}
        </div>
      </main>

      <footer className="absolute bottom-4 text-center text-xs text-muted-foreground">
        One Switch. Infinite Answers.
      </footer>
    </div>
  );
}

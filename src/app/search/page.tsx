import { Suspense } from "react";
import { aiSearchSummarization } from "@/ai/flows/ai-search-summarization";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Logo } from "@/components/logo";
import { SearchForm } from "@/components/search-form";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SettingsSheet } from "@/components/settings-sheet";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { Bot, Newspaper, Image as ImageIcon } from "lucide-react";

const mockSearchResults = [
  {
    title: "The Future of AI: Trends to Watch - TechForward",
    link: "#",
    snippet:
      "Explore the latest advancements in artificial intelligence, from large language models to generative art and their impact on society.",
  },
  {
    title: "Progressive Web Apps (PWAs) in 2024 | Web.dev",
    link: "#",
    snippet:
      "A comprehensive guide to building and deploying high-performance PWAs with offline support, push notifications, and more.",
  },
  {
    title: "Zero Trust: The New Paradigm of Cybersecurity - CSO Online",
    link: "#",
    snippet:
      "Understand the principles of a Zero Trust architecture and how it can bolster your organization's security posture against modern threats.",
  },
  {
    title: "What's New in Next.js 15 - Vercel",
    link: "#",
    snippet:
      "Discover the new features, performance improvements, and developer experience enhancements in the latest version of Next.js.",
  },
  {
    title: "Building the Decentralized Web with IPFS and Filecoin",
    link: "#",
    snippet:
      "An introduction to the concepts behind the decentralized web (Web3) and how to use technologies like IPFS for resilient, censorship-resistant applications.",
  },
];

const AISummary = ({ content }: { content: string }) => (
  <Card className="bg-black/50 border-primary/20">
    <CardHeader>
      <div className="flex items-center gap-2">
        <Bot className="h-6 w-6 text-primary" />
        <CardTitle className="text-primary">AI Summary</CardTitle>
      </div>
    </CardHeader>
    <CardContent>
      <p className="text-muted-foreground">{content}</p>
    </CardContent>
  </Card>
);

const SearchResults = async ({
  searchParams,
}: {
  searchParams: { q?: string; mode?: string };
}) => {
  const query = searchParams.q || "";
  const mode = searchParams.mode || "standard";

  let summary = null;
  if (mode === "ai" && query) {
    try {
      const searchResultsString = mockSearchResults
        .map((r) => `Title: ${r.title}\nSnippet: ${r.snippet}`)
        .join("\n\n");
      const aiResult = await aiSearchSummarization({
        query,
        searchResults: searchResultsString,
      });
      summary = aiResult.summary;
    } catch (error) {
      console.error("AI summarization failed:", error);
      summary = "Could not generate AI summary at this time.";
    }
  }

  return (
    <div className="space-y-6">
      {summary && <AISummary content={summary} />}
      <div className="space-y-6">
        {mockSearchResults.map((result, index) => (
          <Card key={index} className="bg-neutral-900/50 border-neutral-800">
            <CardHeader>
              <a
                href={result.link}
                className="text-lg font-semibold text-primary/90 hover:underline"
              >
                {result.title}
              </a>
              <CardDescription>{result.link}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{result.snippet}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string; mode?: string };
}) {
  const mode = searchParams.mode || "standard";

  return (
    <div className="min-h-screen bg-black selection:bg-primary/20">
      <header className="sticky top-0 z-10 w-full border-b border-neutral-800 bg-black/80 backdrop-blur-md">
        <div className="container mx-auto flex h-20 items-center gap-4 px-4">
          <Link href="/" aria-label="Go to homepage">
            <Logo className="h-8 w-8" />
          </Link>
          <div className="flex-grow">
            <SearchForm />
          </div>
          <div className="hidden md:block">
            <SettingsSheet />
          </div>
        </div>
        <div className="container mx-auto px-4">
          <Tabs defaultValue={mode}>
            <TabsList className="bg-transparent">
              <TabsTrigger value="standard">All</TabsTrigger>
              <TabsTrigger value="images" disabled>
                <ImageIcon className="mr-2 h-4 w-4" /> Images
              </TabsTrigger>
              <TabsTrigger value="news" disabled>
                <Newspaper className="mr-2 h-4 w-4" /> News
              </TabsTrigger>
              <TabsTrigger value="ai" className="data-[state=active]:text-primary data-[state=active]:border-primary/50">
                <Bot className="mr-2 h-4 w-4" /> AI
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-6">
        <Suspense
          fallback={
            <div className="space-y-6">
              <Skeleton className="h-32 w-full" />
              <div className="space-y-4">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
              </div>
            </div>
          }
        >
          <SearchResults searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}

import { Metadata } from "next";
import { blogPosts } from "@/data/blog";
import { BlogList } from "./blog-list";
import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Calculator Blog & Financial Guides | ModernCalc Tools",
  description: "Read helpful articles on financial planning, loan amortization, health and fitness tips, GST taxation rules, and how to utilize our calculators.",
};

export default function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Header */}
      <section className="relative overflow-hidden pt-20 pb-16 px-4 border-b border-border/40">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5 -z-10" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay -z-10" />
        
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <Badge variant="secondary" className="mb-4 py-1 px-3 rounded-full border-primary/20 bg-primary/10 text-primary">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            <span>Guides, Tips & Insights</span>
          </Badge>
          
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            ModernCalc Blog
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Deep dives into finance, tax laws, investment strategies, and wellness parameters to help you make smarter decisions.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <BlogList posts={blogPosts} />
        </div>
      </main>
    </div>
  );
}

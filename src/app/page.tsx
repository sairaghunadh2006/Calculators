import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { SearchBar } from "@/components/search-bar";
import { categories } from "@/data/categories";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const popularCalculators = [
    { id: "emi-calculator", title: "EMI Calculator", desc: "Calculate your monthly EMI, total interest, and payment schedule.", category: "Finance" },
    { id: "sip-calculator", title: "SIP Calculator", desc: "Estimate returns on your mutual fund SIP investments over time.", category: "Investment" },
    { id: "bmi-calculator", title: "BMI Calculator", desc: "Check your Body Mass Index and find your ideal weight range.", category: "Health" },
    { id: "gst-calculator", title: "GST Calculator", desc: "Quickly calculate inclusive and exclusive GST amounts.", category: "Tax" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-32 lg:pt-36 lg:pb-40 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5 -z-10" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay -z-10" />
        
        {/* Animated Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50 animate-pulse mix-blend-multiply dark:mix-blend-screen -z-10" />
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-secondary/20 rounded-full blur-3xl opacity-50 animate-pulse delay-1000 mix-blend-multiply dark:mix-blend-screen -z-10" />

        <div className="container mx-auto text-center max-w-4xl relative z-10">
          <Badge variant="secondary" className="mb-6 py-1.5 px-4 rounded-full border-primary/20 bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
            <Sparkles className="w-4 h-4 mr-2" />
            <span>Discover 100+ Free Tools</span>
          </Badge>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
            Simplify complex math with <br className="hidden md:block" />
            <span className="text-gradient animate-gradient">ModernCalc</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Fast, accurate, and beautifully designed calculators for your everyday needs. No ads, completely free.
          </p>
          
          <SearchBar />
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-muted/30 px-4 border-y">
        <div className="container mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-2">Browse by Category</h2>
              <p className="text-muted-foreground text-lg">Find the perfect tool for your specific needs.</p>
            </div>
            <Link href="/categories" className="hidden md:flex items-center text-primary font-medium hover:underline">
              View all <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Link key={category.id} href={`/categories/${category.id}`}>
                  <Card className="glass-card h-full border-transparent hover:border-primary/20 group">
                    <CardHeader>
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${category.bg} transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                        <Icon className={`w-7 h-7 ${category.color}`} />
                      </div>
                      <CardTitle className="text-xl group-hover:text-primary transition-colors">{category.title}</CardTitle>
                      <CardDescription className="text-base">{category.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              );
            })}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link href="/categories" className="inline-flex items-center justify-center w-full bg-primary/10 text-primary font-medium px-6 py-3 rounded-xl hover:bg-primary/20 transition-colors">
              View all categories <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Tools Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Trending Calculators</h2>
            <p className="text-muted-foreground text-lg">Our most popular tools used by thousands daily.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {popularCalculators.map((calc) => (
              <Link key={calc.id} href={`/calculators/${calc.id}`}>
                <Card className="glass group hover:border-primary/50 transition-all duration-300">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="outline" className="bg-background">{calc.category}</Badge>
                      <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                    <CardTitle className="text-2xl mb-2 group-hover:text-primary transition-colors">{calc.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">{calc.desc}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

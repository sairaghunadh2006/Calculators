import { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/data/categories";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "All Calculator Categories | ModernCalc Tools",
  description: "Browse all our premium online calculators by category including finance, health, math, and more.",
};

export default function CategoriesPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-6xl">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Calculator Categories</h1>
        <p className="text-xl text-muted-foreground max-w-2xl">
          Browse our extensive collection of specialized calculators designed for your everyday needs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <Link key={category.id} href={`/categories/${category.id}`}>
              <Card className="glass-card h-full border-transparent hover:border-primary/20 group relative overflow-hidden">
                <CardHeader>
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${category.bg} transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon className={`w-8 h-8 ${category.color}`} />
                  </div>
                  <CardTitle className="text-2xl mb-2 group-hover:text-primary transition-colors">{category.title}</CardTitle>
                  <CardDescription className="text-base">{category.description}</CardDescription>
                </CardHeader>
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all">
                  <div className="bg-primary/10 p-2 rounded-full text-primary">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

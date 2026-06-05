import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/data/categories";
import { getCalculatorsByCategory } from "@/data/calculators";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, Calculator } from "lucide-react";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const category = categories.find((c) => c.id === resolvedParams.slug);
  
  if (!category) {
    return {
      title: "Category Not Found",
    };
  }
  
  return {
    title: `${category.title} | ModernCalc Tools`,
    description: category.description,
  };
}

export function generateStaticParams() {
  return categories.map((c) => ({
    slug: c.id,
  }));
}

export default async function CategoryPage({ params }: Props) {
  const resolvedParams = await params;
  const category = categories.find((c) => c.id === resolvedParams.slug);

  if (!category) {
    notFound();
  }

  const categoryCalculators = getCalculatorsByCategory(category.id);
  const Icon = category.icon;

  return (
    <div className="container mx-auto px-4 py-16 max-w-6xl">
      <Link
        href="/categories"
        className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        All Categories
      </Link>

      <div className="flex items-center gap-6 mb-12 border-b pb-8">
        <div className={`w-20 h-20 rounded-2xl flex items-center justify-center ${category.bg}`}>
          <Icon className={`w-10 h-10 ${category.color}`} />
        </div>
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2">{category.title}</h1>
          <p className="text-xl text-muted-foreground">{category.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categoryCalculators.length > 0 ? (
          categoryCalculators.map((calc) => (
            <Link key={calc.id} href={`/calculators/${calc.id}`}>
              <Card className="glass group hover:border-primary/50 transition-all duration-300 h-full">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <Calculator className="w-5 h-5 text-primary" />
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                  <CardTitle className="text-2xl mb-2 group-hover:text-primary transition-colors">{calc.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{calc.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))
        ) : (
          <div className="col-span-1 md:col-span-2 text-center py-20 bg-muted/30 rounded-2xl border border-dashed">
            <Calculator className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-semibold mb-2">No calculators found</h3>
            <p className="text-muted-foreground">We are working on adding tools to this category soon.</p>
          </div>
        )}
      </div>
    </div>
  );
}

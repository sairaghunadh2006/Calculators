import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Share2, Info, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface CalculatorLayoutProps {
  title: string;
  description: string;
  category: string;
  children: React.ReactNode;
  formula?: React.ReactNode;
  faq?: { question: string; answer: string }[];
}

export function CalculatorLayout({
  title,
  description,
  category,
  children,
  formula,
  faq,
}: CalculatorLayoutProps) {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <Link
          href="/categories"
          className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Categories
        </Link>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <Badge variant="outline" className="mb-3 uppercase tracking-wider text-xs">
              {category}
            </Badge>
            <h1 className="text-4xl font-extrabold tracking-tight mb-2">{title}</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">{description}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="hidden sm:flex">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Calculator Interface */}
          <Card className="glass-card overflow-hidden">
            <CardContent className="p-0 sm:p-6 lg:p-8">
              {children}
            </CardContent>
          </Card>

          {/* Formula Section */}
          {formula && (
            <Card className="border-primary/10 bg-primary/5">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/20 p-2 rounded-full mt-1">
                    <Info className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">How it works</h3>
                    <div className="text-muted-foreground prose dark:prose-invert max-w-none">
                      {formula}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* FAQ Section */}
          {faq && faq.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {faq.map((item, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <h4 className="font-semibold text-lg mb-2 flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        {item.question}
                      </h4>
                      <p className="text-muted-foreground ml-7">{item.answer}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4 text-lg">Related Calculators</h3>
              <ul className="space-y-3 text-sm">
                <li><Link href="/calculators/emi-calculator" className="text-muted-foreground hover:text-primary">EMI Calculator</Link></li>
                <li><Link href="/calculators/sip-calculator" className="text-muted-foreground hover:text-primary">SIP Calculator</Link></li>
                <li><Link href="/calculators/gst-calculator" className="text-muted-foreground hover:text-primary">GST Calculator</Link></li>
                <li><Link href="/calculators/bmi-calculator" className="text-muted-foreground hover:text-primary">BMI Calculator</Link></li>
              </ul>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 text-center">
            <CardContent className="p-6">
              <h3 className="font-bold text-xl mb-2">Ad Space</h3>
              <p className="text-sm text-muted-foreground">Premium ad placement here</p>
              <div className="w-full h-48 bg-muted/50 rounded-lg mt-4 flex items-center justify-center text-muted-foreground text-xs uppercase tracking-widest border border-dashed border-muted-foreground/30">
                Ad Placeholder
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

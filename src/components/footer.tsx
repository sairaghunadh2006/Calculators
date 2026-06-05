import * as React from "react";
import Link from "next/link";
import { Calculator } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-12 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-primary/10 p-2 rounded-lg">
                <Calculator className="h-5 w-5 text-primary" />
              </div>
              <span className="font-bold">ModernCalc</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Premium quality, free online calculators and tools for everyone. Fast, responsive, and easy to use.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Top Categories</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/categories/finance" className="hover:text-primary transition-colors">Finance Calculators</Link></li>
              <li><Link href="/categories/health" className="hover:text-primary transition-colors">Health Calculators</Link></li>
              <li><Link href="/categories/math" className="hover:text-primary transition-colors">Math Calculators</Link></li>
              <li><Link href="/categories" className="hover:text-primary transition-colors">View All Categories</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Popular Tools</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/calculators/emi-calculator" className="hover:text-primary transition-colors">EMI Calculator</Link></li>
              <li><Link href="/calculators/bmi-calculator" className="hover:text-primary transition-colors">BMI Calculator</Link></li>
              <li><Link href="/calculators/sip-calculator" className="hover:text-primary transition-colors">SIP Calculator</Link></li>
              <li><Link href="/calculators/age-calculator" className="hover:text-primary transition-colors">Age Calculator</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Legal & Info</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} ModernCalc Tools. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

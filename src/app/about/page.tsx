import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | ModernCalc Tools",
  description: "Learn more about ModernCalc Tools and our mission to provide the best free online calculators.",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8">About ModernCalc</h1>
      
      <div className="prose prose-lg dark:prose-invert max-w-none space-y-6">
        <p className="text-xl text-muted-foreground leading-relaxed">
          ModernCalc was founded with a simple mission: to provide everyone with access to premium, accurate, and easy-to-use calculation tools completely free of charge.
        </p>
        
        <h2 className="text-2xl font-bold mt-12 mb-4">Our Story</h2>
        <p>
          We noticed that most online calculators were cluttered with ads, had poor mobile experiences, or were overly complicated. We decided to build a platform that focuses on user experience, beautiful design, and most importantly, accurate mathematical models.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">Why Choose Us?</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>100% Free:</strong> No hidden fees, no premium subscriptions.</li>
          <li><strong>Privacy First:</strong> We don't store your personal calculation data on our servers.</li>
          <li><strong>Mobile Optimized:</strong> Works flawlessly on your smartphone or tablet.</li>
          <li><strong>Constantly Improving:</strong> We regularly update our formulas and add new tools based on user feedback.</li>
        </ul>
      </div>
    </div>
  );
}

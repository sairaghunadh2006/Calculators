export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string; // Markdown or simple HTML
  date: string;
  readTime: string;
  author: string;
  category: string;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "understanding-home-loan-emis",
    title: "Understanding Home Loan EMIs: A Beginner's Guide",
    excerpt: "Learn how Equated Monthly Installments (EMIs) are calculated, how principal and interest components shift over time, and tips to reduce your interest burden.",
    content: `
      <p class="lead text-xl text-muted-foreground mb-6">
        Taking a home loan is one of the biggest financial commitments most people make. A crucial part of this journey is understanding your Equated Monthly Installment (EMI).
      </p>
      
      <p>
        An EMI is a fixed payment made by a borrower to a lender on a specified date each calendar month. EMIs are applied to both interest and principal each month, so that over a specified number of years, the loan is paid off in full.
      </p>

      <h3 class="text-2xl font-bold mt-8 mb-4">How is EMI Calculated?</h3>
      <p>
        The mathematical formula for calculating EMI is:
      </p>
      <div class="bg-muted p-4 rounded-xl font-mono text-center my-6">
        EMI = [P x R x (1+R)^N] / [(1+R)^N - 1]
      </div>
      <p class="text-sm text-muted-foreground mb-6">
        Where:
        <br /><strong>P</strong> = Principal loan amount
        <br /><strong>R</strong> = Monthly interest rate (Annual rate / 12 / 100)
        <br /><strong>N</strong> = Loan tenure in months
      </p>

      <h3 class="text-2xl font-bold mt-8 mb-4">The Amortization Schedule</h3>
      <p>
        In the initial years of your loan, a larger portion of your EMI goes toward paying off the interest. As the principal reduces over time, the interest component decreases, and a larger portion goes toward repaying the principal.
      </p>

      <h3 class="text-2xl font-bold mt-8 mb-4">Tips to Reduce Your Home Loan Burden</h3>
      <ul class="list-disc pl-6 space-y-2 my-4">
        <li><strong>Make Prepayments:</strong> Even paying one extra EMI per year can significantly reduce your loan tenure and interest paid.</li>
        <li><strong>Choose a Shorter Tenure:</strong> While this increases your monthly EMI, it drastically cuts the total interest paid.</li>
        <li><strong>Compare Rates:</strong> Periodically check if other lenders offer lower rates and consider transferring your balance if savings are substantial.</li>
      </ul>
    `,
    date: "June 03, 2026",
    readTime: "4 min read",
    author: "Rohan Sharma",
    category: "Finance",
    tags: ["Home Loan", "EMI", "Personal Finance"]
  },
  {
    slug: "power-of-compounding-sip",
    title: "The Power of Compounding: Why You Should Start a Mutual Fund SIP Today",
    excerpt: "Discover how Systematic Investment Plans (SIPs) utilize the magic of compound interest and rupee cost averaging to build long-term wealth.",
    content: `
      <p class="lead text-xl text-muted-foreground mb-6">
        Compound interest is often called the eighth wonder of the world. Those who understand it, earn it; those who don't, pay it.
      </p>
      
      <p>
        A Systematic Investment Plan (SIP) is a method of investing in mutual funds where you contribute a fixed sum regularly (monthly or quarterly) rather than making a one-time lump sum investment.
      </p>

      <h3 class="text-2xl font-bold mt-8 mb-4">How Compounding Works in SIP</h3>
      <p>
        When you invest regularly, your money earns returns. In the next period, both your original investment and the returns generated earn further returns. Over a long investment horizon, this compounding effect snowballs, creating substantial wealth from relatively small monthly contributions.
      </p>

      <h3 class="text-2xl font-bold mt-8 mb-4">The Benefits of Rupee Cost Averaging</h3>
      <p>
        Because market prices fluctuate, your fixed monthly SIP buys more mutual fund units when prices are low and fewer units when prices are high. Over time, this averages out the cost of acquisition per unit, protecting you from the risks of trying to time the market.
      </p>

      <h3 class="text-2xl font-bold mt-8 mb-4">Starting Early vs. Starting Late</h3>
      <p>
        Consider two investors, A and B:
      </p>
      <ul class="list-disc pl-6 space-y-2 my-4">
        <li><strong>Investor A</strong> starts a monthly SIP of $100 at age 25. By age 55 (30 years), assuming a 12% annual return, the portfolio grows to approximately <strong>$353,000</strong>.</li>
        <li><strong>Investor B</strong> starts the same $100 SIP at age 35. By age 55 (20 years) under the same return, the portfolio grows to only about <strong>$100,000</strong>.</li>
      </ul>
      <p class="font-semibold mt-4">
        Delaying your investment by just 10 years cost Investor B more than $250,000 in compounding returns!
      </p>
    `,
    date: "May 28, 2026",
    readTime: "5 min read",
    author: "Priya Patel",
    category: "Investment",
    tags: ["SIP", "Mutual Funds", "Compounding"]
  },
  {
    slug: "gst-calculation-demystified",
    title: "GST Calculation Demystified: Inclusive vs. Exclusive Explained",
    excerpt: "Confused about how Goods and Services Tax (GST) is calculated? Learn how to calculate inclusive and exclusive GST easily.",
    content: `
      <p class="lead text-xl text-muted-foreground mb-6">
        Goods and Services Tax (GST) is an indirect tax used in many countries. Understanding how to calculate GST is essential for business owners and consumers alike.
      </p>
      
      <p>
        Calculating GST can sometimes get confusing, especially when switching between "GST Inclusive" and "GST Exclusive" prices. Let's break down the calculations.
      </p>

      <h3 class="text-2xl font-bold mt-8 mb-4">1. GST Exclusive (Adding GST to Base Amount)</h3>
      <p>
        When you have a base price and need to add GST to it, the calculation is simple:
      </p>
      <div class="bg-muted p-4 rounded-xl font-mono text-center my-6">
        GST Amount = Base Price x (GST Rate / 100)
        <br />Total Price = Base Price + GST Amount
      </div>
      <p>
        For example, if the base price is $100 and the GST rate is 18%:
        <br />GST = $100 x 0.18 = $18
        <br />Total Price = $118
      </p>

      <h3 class="text-2xl font-bold mt-8 mb-4">2. GST Inclusive (Extracting GST from Total Amount)</h3>
      <p>
        When the price already includes GST and you need to find the base price and the tax paid, the formulas are:
      </p>
      <div class="bg-muted p-4 rounded-xl font-mono text-center my-6">
        Base Price = Total Price / (1 + (GST Rate / 100))
        <br />GST Amount = Total Price - Base Price
      </div>
      <p>
        For example, if the total retail price is $118 and the GST rate is 18%:
        <br />Base Price = $118 / 1.18 = $100
        <br />GST Amount = $118 - $100 = $18
      </p>
    `,
    date: "May 15, 2026",
    readTime: "3 min read",
    author: "Alex Mercer",
    category: "Tax",
    tags: ["GST", "Tax", "Business Calculator"]
  },
  {
    slug: "beyond-the-scale-bmi-explained",
    title: "Beyond the Scale: What Your BMI Actually Tells You About Your Health",
    excerpt: "Body Mass Index (BMI) is a popular screening tool, but what does it really measure, and what are its limitations?",
    content: `
      <p class="lead text-xl text-muted-foreground mb-6">
        Body Mass Index (BMI) is widely used by doctors and health organizations to classify weight, but it's important to understand what it can and cannot do.
      </p>
      
      <p>
        BMI is a simple calculation that uses height and weight to estimate body fat. The formula is:
      </p>
      <div class="bg-muted p-4 rounded-xl font-mono text-center my-6">
        BMI = Weight (kg) / [Height (m) x Height (m)]
      </div>

      <h3 class="text-2xl font-bold mt-8 mb-4">Understanding the Categories</h3>
      <p>
        The standard weight status categories associated with BMI ranges for adults are:
      </p>
      <ul class="list-disc pl-6 space-y-2 my-4">
        <li><strong>Below 18.5:</strong> Underweight</li>
        <li><strong>18.5 – 24.9:</strong> Normal weight</li>
        <li><strong>25.0 – 29.9:</strong> Overweight</li>
        <li><strong>30.0 and Above:</strong> Obese</li>
      </ul>

      <h3 class="text-2xl font-bold mt-8 mb-4">Limitations of BMI</h3>
      <p>
        While BMI is a useful screening tool, it does have significant limitations because it does not directly measure body fat:
      </p>
      <ul class="list-disc pl-6 space-y-2 my-4">
        <li><strong>Does not distinguish muscle from fat:</strong> Muscle is much denser than fat. An athlete or bodybuilder with high muscle mass might have a high BMI but very low body fat.</li>
        <li><strong>Ignores fat distribution:</strong> Visceral fat (fat stored around internal organs in the abdomen) carries higher health risks than subcutaneous fat (fat stored under the skin). BMI cannot differentiate where fat is distributed.</li>
        <li><strong>Doesn't account for age or gender:</strong> Older adults tend to have more body fat than younger adults with the same BMI. Similarly, women generally have more body fat than men at the same BMI.</li>
      </ul>

      <h3 class="text-2xl font-bold mt-8 mb-4">The Takeaway</h3>
      <p>
        Use BMI as a starting point or a general indicator, but always pair it with other metrics like waist circumference, body composition analysis, and consultation with a healthcare professional to get a complete picture of your health.
      </p>
    `,
    date: "May 10, 2026",
    readTime: "4 min read",
    author: "Dr. Sarah Jenkins",
    category: "Health",
    tags: ["BMI", "Health", "Fitness"]
  }
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((post) => post.category.toLowerCase() === category.toLowerCase());
}

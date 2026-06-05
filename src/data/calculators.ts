export interface CalculatorInfo {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  seoTitle: string;
  seoDescription: string;
  icon?: string;
}

export const calculators: CalculatorInfo[] = [
  {
    id: "emi-calculator",
    title: "EMI Calculator",
    description: "Calculate your Equated Monthly Installment (EMI) for home loans, car loans, or personal loans.",
    categoryId: "finance",
    seoTitle: "EMI Calculator - Calculate Home, Car & Personal Loan EMI Online",
    seoDescription: "Free online EMI calculator to calculate your monthly EMI, total interest, and complete payment schedule for any loan.",
  },
  {
    id: "sip-calculator",
    title: "SIP Calculator",
    description: "Estimate returns on your mutual fund SIP investments over time.",
    categoryId: "investment",
    seoTitle: "SIP Calculator - Mutual Fund Return Calculator Online",
    seoDescription: "Calculate the future value of your monthly SIP investments with our free, easy-to-use SIP calculator.",
  },
  {
    id: "gst-calculator",
    title: "GST Calculator",
    description: "Quickly calculate inclusive and exclusive GST amounts.",
    categoryId: "tax",
    seoTitle: "GST Calculator - Calculate GST Online (Inclusive & Exclusive)",
    seoDescription: "Free GST calculator to easily add or remove GST from a given amount. Supports multiple tax slabs.",
  },
  {
    id: "bmi-calculator",
    title: "BMI Calculator",
    description: "Check your Body Mass Index and find your ideal weight range.",
    categoryId: "health",
    seoTitle: "BMI Calculator - Check Your Body Mass Index Online",
    seoDescription: "Free online BMI calculator for men, women, and children. Find out if you are at a healthy weight.",
  },
  // Phase 4 calculators
  {
    id: "age-calculator",
    title: "Age Calculator",
    description: "Calculate your exact age in years, months, and days.",
    categoryId: "math",
    seoTitle: "Age Calculator - Calculate Exact Age Online",
    seoDescription: "Free online age calculator to find your chronological age in years, months, days, and even seconds.",
  },
  {
    id: "percentage-calculator",
    title: "Percentage Calculator",
    description: "Calculate percentages easily. Find X% of Y, or what % is X of Y.",
    categoryId: "math",
    seoTitle: "Percentage Calculator - Free Online Tool",
    seoDescription: "Easy to use online percentage calculator. Solve percentage problems quickly and easily.",
  },
  {
    id: "loan-calculator",
    title: "Loan Calculator",
    description: "Calculate loan payments and total interest over the life of a loan.",
    categoryId: "finance",
    seoTitle: "Loan Calculator - Calculate Monthly Payments",
    seoDescription: "Calculate your monthly loan payments, total interest, and amortization schedule with our free loan calculator.",
  },
  {
    id: "compound-interest-calculator",
    title: "Compound Interest Calculator",
    description: "Calculate how your money can grow over time with compound interest.",
    categoryId: "investment",
    seoTitle: "Compound Interest Calculator - Calculate Future Value",
    seoDescription: "Free compound interest calculator to estimate the future value of your investments.",
  },
  {
    id: "scientific-calculator",
    title: "Scientific Calculator",
    description: "Perform complex scientific and mathematical calculations.",
    categoryId: "math",
    seoTitle: "Online Scientific Calculator - Free Math Tool",
    seoDescription: "Free online scientific calculator with advanced mathematical functions including trigonometry and logarithms.",
  },
  {
    id: "unit-converter",
    title: "Unit Converter",
    description: "Convert units of length, weight, and temperature instantly.",
    categoryId: "converters",
    seoTitle: "Online Unit Converter - Length, Weight, Temp Conversions",
    seoDescription: "Free online unit converter to quickly convert values between metric and imperial units of length, weight, and temperature.",
  },
  {
    id: "gpa-calculator",
    title: "GPA / CGPA Calculator",
    description: "Calculate your semester GPA or cumulative CGPA with our easy grade tracker.",
    categoryId: "education",
    seoTitle: "GPA & CGPA Calculator - Track Semester Grades Online",
    seoDescription: "Track your academic grades, credits, and overall GPA or cumulative CGPA using our free online grade calculator.",
  },
  {
    id: "ai-math-assistant",
    title: "AI Math Assistant",
    description: "Solve complex math problems, get step-by-step guidance, and ask calculator questions to our smart AI assistant.",
    categoryId: "ai",
    seoTitle: "AI Math Assistant - Smart Calculator & Solver Online",
    seoDescription: "An interactive AI-powered assistant designed to guide you through solving math problems and formula structures step by step.",
  },
  {
    id: "macro-calculator",
    title: "Macro & Calorie Calculator",
    description: "Calculate your daily calorie needs and optimal macronutrients split based on your body goal.",
    categoryId: "fitness",
    seoTitle: "Macro & Calorie Calculator - Optimize Caloric Goals Online",
    seoDescription: "Estimate your Total Daily Energy Expenditure (TDEE) and optimal protein, fat, and carb intake splits to lose, maintain, or gain weight.",
  }
];

export function getCalculatorBySlug(slug: string) {
  return calculators.find((calc) => calc.id === slug);
}

export function getCalculatorsByCategory(categoryId: string) {
  return calculators.filter((calc) => calc.categoryId === categoryId);
}

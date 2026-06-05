import { notFound } from "next/navigation";
import { Metadata } from "next";
import { calculators, getCalculatorBySlug } from "@/data/calculators";
import { CalculatorLayout } from "@/components/calculator-layout";
import dynamic from "next/dynamic";

// Dynamically import calculators to reduce initial bundle size
const EMICalculator = dynamic(() => import("@/components/calculators/emi-calculator").then(mod => mod.EMICalculator), { loading: () => <p>Loading calculator...</p> });
const SIPCalculator = dynamic(() => import("@/components/calculators/sip-calculator").then(mod => mod.SIPCalculator), { loading: () => <p>Loading calculator...</p> });
const GSTCalculator = dynamic(() => import("@/components/calculators/gst-calculator").then(mod => mod.GSTCalculator), { loading: () => <p>Loading calculator...</p> });
const BMICalculator = dynamic(() => import("@/components/calculators/bmi-calculator").then(mod => mod.BMICalculator), { loading: () => <p>Loading calculator...</p> });
const AgeCalculator = dynamic(() => import("@/components/calculators/age-calculator").then(mod => mod.AgeCalculator), { loading: () => <p>Loading calculator...</p> });
const PercentageCalculator = dynamic(() => import("@/components/calculators/percentage-calculator").then(mod => mod.PercentageCalculator), { loading: () => <p>Loading calculator...</p> });
const LoanCalculator = dynamic(() => import("@/components/calculators/loan-calculator").then(mod => mod.LoanCalculator), { loading: () => <p>Loading calculator...</p> });
const CompoundInterestCalculator = dynamic(() => import("@/components/calculators/compound-interest-calculator").then(mod => mod.CompoundInterestCalculator), { loading: () => <p>Loading calculator...</p> });
const ScientificCalculator = dynamic(() => import("@/components/calculators/scientific-calculator").then(mod => mod.ScientificCalculator), { loading: () => <p>Loading calculator...</p> });
const UnitConverter = dynamic(() => import("@/components/calculators/unit-converter").then(mod => mod.UnitConverter), { loading: () => <p>Loading calculator...</p> });
const GPACalculator = dynamic(() => import("@/components/calculators/gpa-calculator").then(mod => mod.GPACalculator), { loading: () => <p>Loading calculator...</p> });
const AIMathAssistant = dynamic(() => import("@/components/calculators/ai-math-assistant").then(mod => mod.AIMathAssistant), { loading: () => <p>Loading calculator...</p> });
const MacroCalculator = dynamic(() => import("@/components/calculators/macro-calculator").then(mod => mod.MacroCalculator), { loading: () => <p>Loading calculator...</p> });

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const calc = getCalculatorBySlug(resolvedParams.slug);
  
  if (!calc) {
    return {
      title: "Calculator Not Found",
    };
  }
  
  return {
    title: calc.seoTitle,
    description: calc.seoDescription,
  };
}

export function generateStaticParams() {
  return calculators.map((calc) => ({
    slug: calc.id,
  }));
}

export default async function CalculatorPage({ params }: Props) {
  const resolvedParams = await params;
  const calc = getCalculatorBySlug(resolvedParams.slug);

  if (!calc) {
    notFound();
  }

  // Determine which calculator component to render
  let CalculatorComponent = null;
  switch (calc.id) {
    case "emi-calculator":
      CalculatorComponent = <EMICalculator />;
      break;
    case "sip-calculator":
      CalculatorComponent = <SIPCalculator />;
      break;
    case "gst-calculator":
      CalculatorComponent = <GSTCalculator />;
      break;
    case "bmi-calculator":
      CalculatorComponent = <BMICalculator />;
      break;
    case "age-calculator":
      CalculatorComponent = <AgeCalculator />;
      break;
    case "percentage-calculator":
      CalculatorComponent = <PercentageCalculator />;
      break;
    case "loan-calculator":
      CalculatorComponent = <LoanCalculator />;
      break;
    case "compound-interest-calculator":
      CalculatorComponent = <CompoundInterestCalculator />;
      break;
    case "scientific-calculator":
      CalculatorComponent = <ScientificCalculator />;
      break;
    case "unit-converter":
      CalculatorComponent = <UnitConverter />;
      break;
    case "gpa-calculator":
      CalculatorComponent = <GPACalculator />;
      break;
    case "ai-math-assistant":
      CalculatorComponent = <AIMathAssistant />;
      break;
    case "macro-calculator":
      CalculatorComponent = <MacroCalculator />;
      break;
    default:
      CalculatorComponent = <div className="p-8 text-center text-muted-foreground">This calculator is under development. Please check back later.</div>;
  }

  // Demo FAQ data
  const faq = [
    {
      question: `What is the ${calc.title}?`,
      answer: calc.description
    },
    {
      question: "Is this calculator free to use?",
      answer: "Yes, all our calculators are 100% free to use with no hidden charges."
    }
  ];

  return (
    <CalculatorLayout
      title={calc.title}
      description={calc.description}
      category={calc.categoryId}
      faq={faq}
    >
      {CalculatorComponent}
    </CalculatorLayout>
  );
}

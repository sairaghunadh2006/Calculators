"use client";

import React, { useState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Bot, User, Send, Sparkles } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export function AIMathAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I am your AI Math Assistant. Type any calculation, conversions, or math question, and I will explain the steps for you.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input;
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = generateAIResponse(userMessage);
      simulateTypingEffect(response);
    }, 1200);
  };

  const simulateTypingEffect = (fullText: string) => {
    setIsTyping(false);
    setMessages((prev) => [...prev, { role: "assistant", content: "" }]);
    
    let currentText = "";
    let index = 0;
    
    const words = fullText.split(" ");
    const interval = setInterval(() => {
      if (index < words.length) {
        currentText += (index === 0 ? "" : " ") + words[index];
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: "assistant", content: currentText };
          return updated;
        });
        index++;
      } else {
        clearInterval(interval);
      }
    }, 40);
  };

  const generateAIResponse = (query: string): string => {
    const q = query.toLowerCase();

    // Check for interest/loan
    if (q.includes("emi") || q.includes("loan") || q.includes("interest")) {
      const numbers = q.match(/\d+(\.\d+)?/g);
      if (numbers && numbers.length >= 2) {
        const principal = Number(numbers[0]);
        const rate = Number(numbers[1]);
        const years = numbers[2] ? Number(numbers[2]) : 5;
        
        const r = rate / 12 / 100;
        const n = years * 12;
        const emi = r > 0 ? (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : principal / n;
        const totalPayment = emi * n;
        const interest = totalPayment - principal;

        return `Sure! Let's calculate the loan metrics for a Principal of ₹${principal.toLocaleString()} at an interest rate of ${rate}% p.a. over ${years} years:\n\n` +
          `1. **Monthly Rate (r)**: ${rate}% / 12 months = ${(rate/12).toFixed(4)}% per month.\n` +
          `2. **Total Months (n)**: ${years} years × 12 = ${n} months.\n` +
          `3. **Amortization Formula**: EMI = [P × r × (1+r)^n] / [(1+r)^n - 1]\n` +
          `4. **Calculation Result**:\n` +
          `   - **Monthly EMI**: ₹${Math.round(emi).toLocaleString()}\n` +
          `   - **Total Interest Payable**: ₹${Math.round(interest).toLocaleString()}\n` +
          `   - **Total Payable Amount**: ₹${Math.round(totalPayment).toLocaleString()}`;
      }
      return "To calculate loan payments, please provide values like: 'EMI on 500000 at 8.5% for 15 years'.";
    }

    // Check for percentage query
    if (q.includes("percent") || q.includes("%")) {
      const numbers = q.match(/\d+(\.\d+)?/g);
      if (numbers && numbers.length >= 2) {
        const x = Number(numbers[0]);
        const y = Number(numbers[1]);
        if (q.includes("of")) {
          const result = (x * y) / 100;
          return `Let's calculate ${x}% of ${y}:\n\n` +
            `Formula: (Percentage / 100) × Number\n` +
            `Step 1: Convert percentage to fraction: ${x} / 100 = ${x / 100}\n` +
            `Step 2: Multiply by total value: ${x / 100} × ${y} = **${result.toFixed(2)}**`;
        }
        const result = y !== 0 ? (x / y) * 100 : 0;
        return `Let's find out what percentage ${x} is of ${y}:\n\n` +
          `Formula: (Value / Total) × 100\n` +
          `Step 1: Divide: ${x} / ${y} = ${(x / y).toFixed(4)}\n` +
          `Step 2: Convert to percentage: ${(x / y).toFixed(4)} × 100 = **${result.toFixed(2)}%**`;
      }
      return "For percentage math, try asking: 'What is 15% of 250?' or '45 is what percent of 300?'";
    }

    // Check for simple arithmetic evaluation
    const cleanMathExpr = query.replace(/[^-+*/\d().\s]/g, "");
    if (cleanMathExpr && cleanMathExpr.length > 2 && /^[0-9(]/.test(cleanMathExpr.trim())) {
      try {
        // eslint-disable-next-line no-eval
        const mathResult = eval(cleanMathExpr);
        return `Here is the mathematical calculation for \`${cleanMathExpr.trim()}\`:\n\n` +
          `- **Expression**: ${cleanMathExpr.trim()}\n` +
          `- **Calculated Result**: **${mathResult}**\n\n` +
          `I solved this using order of operations (PEMDAS/BODMAS) rule.`;
      } catch (err) {
        // fall through
      }
    }

    return `I've analyzed your question: "${query}".\n\n` +
      `Here is how you can set up this calculation:\n` +
      `- Identify key values (Principals, values, rates, units).\n` +
      `- Use the matching specialized calculator from the menu above for interactive sliders and breakdown sheets.\n\n` +
      `Feel free to ask a specific math question with numbers (e.g., "What is 18% GST on 1500?", "Calculate GPA for credits 3, 4, 3 with grades A, B, A").`;
  };

  return (
    <div className="flex flex-col h-[500px] border border-border rounded-2xl overflow-hidden bg-card/60 backdrop-blur-xl shadow-2xl">
      <div className="bg-primary/5 p-4 border-b border-border flex items-center gap-3">
        <div className="bg-primary/20 p-2.5 rounded-xl text-primary animate-pulse">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-sm">Smart AI Math Assistant</h4>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            Online & ready to solve
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 max-w-[85%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : ""}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
              msg.role === "user"
                ? "bg-secondary border-secondary/50 text-secondary-foreground"
                : "bg-primary/10 border-primary/25 text-primary"
            }`}>
              {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>
            <div className={`p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
              msg.role === "user"
                ? "bg-primary text-primary-foreground rounded-tr-none"
                : "bg-muted/60 text-foreground border border-border/40 rounded-tl-none"
            }`}>
              {msg.content}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3 max-w-[85%]">
            <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/25 text-primary flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-muted/60 text-muted-foreground p-3 rounded-2xl rounded-tl-none border border-border/40 text-sm flex items-center gap-1.5">
              Thinking
              <span className="flex gap-1">
                <span className="w-1 h-1 bg-muted-foreground/60 rounded-full animate-bounce delay-100" />
                <span className="w-1 h-1 bg-muted-foreground/60 rounded-full animate-bounce delay-200" />
                <span className="w-1 h-1 bg-muted-foreground/60 rounded-full animate-bounce delay-300" />
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} className="p-4 border-t border-border bg-background/40 flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me: 'What is 15% of 850?' or 'EMI on 10000 at 12% for 2 years'..."
          className="flex-1 h-11"
        />
        <Button type="submit" size="icon" className="h-11 w-11 shrink-0" disabled={!input.trim() || isTyping}>
          <Send className="w-4 h-4" />
        </Button>
      </form>
    </div>
  );
}

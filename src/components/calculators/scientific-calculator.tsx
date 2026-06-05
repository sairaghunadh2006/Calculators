"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";

export function ScientificCalculator() {
  const [display, setDisplay] = useState<string>("");
  const [result, setResult] = useState<string>("0");
  const [history, setHistory] = useState<string[]>([]);
  const [memory, setMemory] = useState<number>(0);

  const handleButton = (val: string) => {
    if (val === "C") {
      setDisplay("");
      setResult("0");
    } else if (val === "DEL") {
      setDisplay((prev) => prev.slice(0, -1));
    } else if (val === "=") {
      calculateResult();
    } else {
      setDisplay((prev) => prev + val);
    }
  };

  const calculateResult = () => {
    if (!display) return;
    try {
      // Safely replace words with Math functions
      let expression = display
        .replace(/sin\(/g, "Math.sin(")
        .replace(/cos\(/g, "Math.cos(")
        .replace(/tan\(/g, "Math.tan(")
        .replace(/log\(/g, "Math.log10(")
        .replace(/ln\(/g, "Math.log(")
        .replace(/sqrt\(/g, "Math.sqrt(")
        .replace(/π/g, "Math.PI")
        .replace(/e/g, "Math.E")
        .replace(/\^/g, "**");

      // Balance parentheses if needed
      const openParens = (expression.match(/\(/g) || []).length;
      const closeParens = (expression.match(/\(/g) || []).length;
      if (openParens > closeParens) {
        expression += ")".repeat(openParens - closeParens);
      }

      // Evaluate safely
      // eslint-disable-next-line no-eval
      const evalResult = eval(expression);
      if (evalResult === undefined || isNaN(evalResult)) {
        setResult("Error");
      } else {
        const formatted = Number(Number(evalResult).toFixed(8)).toString();
        setResult(formatted);
        setHistory((prev) => [display + " = " + formatted, ...prev].slice(0, 10));
      }
    } catch (err) {
      setResult("Error");
    }
  };

  const handleMemory = (op: string) => {
    const curVal = Number(result) || 0;
    if (op === "MC") {
      setMemory(0);
    } else if (op === "MR") {
      setDisplay((prev) => prev + memory.toString());
    } else if (op === "M+") {
      setMemory((prev) => prev + curVal);
    } else if (op === "M-") {
      setMemory((prev) => prev - curVal);
    }
  };

  const scientificButtons = [
    { label: "sin(", val: "sin(" },
    { label: "cos(", val: "cos(" },
    { label: "tan(", val: "tan(" },
    { label: "sqrt(", val: "sqrt(" },
    { label: "ln(", val: "ln(" },
    { label: "log(", val: "log(" },
    { label: "π", val: "π" },
    { label: "e", val: "e" },
    { label: "^", val: "^" },
    { label: "(", val: "(" },
    { label: ")", val: ")" },
  ];

  const standardButtons = [
    { label: "MC", action: () => handleMemory("MC"), className: "bg-muted/50 text-muted-foreground" },
    { label: "MR", action: () => handleMemory("MR"), className: "bg-muted/50 text-muted-foreground" },
    { label: "M+", action: () => handleMemory("M+"), className: "bg-muted/50 text-muted-foreground" },
    { label: "M-", action: () => handleMemory("M-"), className: "bg-muted/50 text-muted-foreground" },
    
    { label: "C", action: () => handleButton("C"), className: "bg-orange-500/20 text-orange-500 hover:bg-orange-500/30" },
    { label: "DEL", action: () => handleButton("DEL"), className: "bg-red-500/20 text-red-500 hover:bg-red-500/30" },
    { label: "/", action: () => handleButton("/"), className: "bg-primary/10 text-primary hover:bg-primary/20 font-bold" },
    { label: "*", action: () => handleButton("*"), className: "bg-primary/10 text-primary hover:bg-primary/20 font-bold" },
    
    { label: "7", action: () => handleButton("7") },
    { label: "8", action: () => handleButton("8") },
    { label: "9", action: () => handleButton("9") },
    { label: "-", action: () => handleButton("-"), className: "bg-primary/10 text-primary hover:bg-primary/20 font-bold" },
    
    { label: "4", action: () => handleButton("4") },
    { label: "5", action: () => handleButton("5") },
    { label: "6", action: () => handleButton("6") },
    { label: "+", action: () => handleButton("+"), className: "bg-primary/10 text-primary hover:bg-primary/20 font-bold" },
    
    { label: "1", action: () => handleButton("1") },
    { label: "2", action: () => handleButton("2") },
    { label: "3", action: () => handleButton("3") },
    { label: "=", action: () => handleButton("="), className: "bg-primary text-primary-foreground hover:bg-primary/90 row-span-2 h-full font-bold", isBig: true },
    
    { label: "0", action: () => handleButton("0"), className: "col-span-2" },
    { label: ".", action: () => handleButton(".") },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Calculator Body */}
      <div className="flex-1 max-w-lg mx-auto w-full border rounded-2xl p-6 bg-card shadow-xl space-y-6">
        {/* Screen */}
        <div className="bg-muted/30 p-4 rounded-xl text-right min-h-24 flex flex-col justify-between border border-border/55 font-mono select-all">
          <div className="text-muted-foreground text-sm truncate">{display || "\u00A0"}</div>
          <div className="text-3xl font-bold tracking-tight text-foreground overflow-x-auto whitespace-nowrap">{result}</div>
        </div>

        {/* Scientific buttons */}
        <div className="grid grid-cols-4 gap-2">
          {scientificButtons.map((btn) => (
            <Button
              key={btn.label}
              variant="outline"
              size="sm"
              onClick={() => handleButton(btn.val)}
              className="font-mono py-4 text-xs font-semibold text-muted-foreground/80 hover:text-foreground"
            >
              {btn.label}
            </Button>
          ))}
        </div>

        {/* Standard buttons */}
        <div className="grid grid-cols-4 gap-2">
          {standardButtons.map((btn, index) => (
            <Button
              key={index}
              variant="ghost"
              onClick={btn.action}
              className={`py-6 text-base font-semibold border border-transparent hover:border-border rounded-xl transition-all ${btn.className || "bg-muted/30"} ${btn.isBig ? "h-full" : ""}`}
            >
              {btn.label}
            </Button>
          ))}
        </div>
      </div>

      {/* History Log */}
      <div className="w-full lg:w-1/3 bg-muted/50 p-6 rounded-2xl border border-border/50 flex flex-col min-h-60 justify-start space-y-4">
        <h3 className="text-lg font-bold">Calculation History</h3>
        {history.length > 0 ? (
          <ul className="space-y-3 font-mono text-sm">
            {history.map((item, index) => (
              <li
                key={index}
                className="p-3 bg-card border rounded-xl hover:bg-muted/40 cursor-pointer transition-colors"
                onClick={() => {
                  const expr = item.split(" = ")[0];
                  setDisplay(expr);
                }}
              >
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground italic mt-4">No calculations performed yet.</p>
        )}
      </div>
    </div>
  );
}

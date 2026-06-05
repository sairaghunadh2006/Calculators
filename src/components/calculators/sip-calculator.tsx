"use client";

import React, { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SIPCalculator() {
  const [monthlyInvestment, setMonthlyInvestment] = useState<number>(5000);
  const [expectedReturnRate, setExpectedReturnRate] = useState<number>(12);
  const [timePeriod, setTimePeriod] = useState<number>(10); // in years

  const { investedAmount, estimatedReturns, totalValue } = useMemo(() => {
    const P = monthlyInvestment;
    const i = expectedReturnRate / 100 / 12; // monthly rate of return
    const n = timePeriod * 12; // number of months
    
    if (P <= 0 || timePeriod <= 0) {
      return { investedAmount: 0, estimatedReturns: 0, totalValue: 0 };
    }

    if (i <= 0) {
      const invested = P * n;
      return {
        investedAmount: invested,
        estimatedReturns: 0,
        totalValue: invested
      };
    }

    // M = P × ({[1 + i]^n – 1} / i) × (1 + i).
    const M = P * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    const invested = P * n;
    const returns = M - invested;

    return {
      investedAmount: invested,
      estimatedReturns: returns,
      totalValue: M
    };
  }, [monthlyInvestment, expectedReturnRate, timePeriod]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <div className="flex-1 space-y-6">
        <div className="space-y-2">
          <Label htmlFor="monthly">Monthly Investment (₹)</Label>
          <div className="flex items-center gap-4">
            <Input
              id="monthly"
              type="number"
              value={monthlyInvestment}
              onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
              className="text-lg"
            />
          </div>
          <input
            type="range"
            min="500"
            max="100000"
            step="500"
            value={monthlyInvestment}
            onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
            className="w-full accent-primary h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="returnRate">Expected Return Rate (p.a %)</Label>
          <div className="flex items-center gap-4">
            <Input
              id="returnRate"
              type="number"
              value={expectedReturnRate}
              onChange={(e) => setExpectedReturnRate(Number(e.target.value))}
              className="text-lg"
            />
          </div>
          <input
            type="range"
            min="1"
            max="30"
            step="0.5"
            value={expectedReturnRate}
            onChange={(e) => setExpectedReturnRate(Number(e.target.value))}
            className="w-full accent-primary h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="period">Time Period (Years)</Label>
          <div className="flex items-center gap-4">
            <Input
              id="period"
              type="number"
              value={timePeriod}
              onChange={(e) => setTimePeriod(Number(e.target.value))}
              className="text-lg"
            />
          </div>
          <input
            type="range"
            min="1"
            max="40"
            step="1"
            value={timePeriod}
            onChange={(e) => setTimePeriod(Number(e.target.value))}
            className="w-full accent-primary h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>

      <div className="w-full md:w-1/3 bg-muted/50 p-6 rounded-2xl flex flex-col justify-center space-y-6 border border-border/50">
        <div>
          <p className="text-muted-foreground mb-1 text-sm font-medium">Invested Amount</p>
          <p className="text-2xl font-bold">{formatCurrency(investedAmount)}</p>
        </div>
        <div>
          <p className="text-muted-foreground mb-1 text-sm font-medium">Est. Returns</p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-500">{formatCurrency(estimatedReturns)}</p>
        </div>
        <div className="pt-4 border-t border-border">
          <p className="text-muted-foreground mb-1 text-sm font-medium">Total Value</p>
          <p className="text-4xl font-extrabold text-primary">{formatCurrency(totalValue)}</p>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function CompoundInterestCalculator() {
  const [initialPrincipal, setInitialPrincipal] = useState<number>(100000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(5000);
  const [interestRate, setInterestRate] = useState<number>(10);
  const [years, setYears] = useState<number>(10);
  const [compoundFrequency, setCompoundFrequency] = useState<string>("12"); // 12 = monthly, 4 = quarterly, 1 = annually

  const { totalInvested, totalInterest, futureValue, yearlyBreakdown } = useMemo(() => {
    const P = initialPrincipal;
    const PMT = monthlyContribution;
    const r = interestRate / 100;
    const t = years;
    const n = Number(compoundFrequency); // compounds per year

    if (P < 0 || t <= 0) {
      return { totalInvested: 0, totalInterest: 0, futureValue: 0, yearlyBreakdown: [] };
    }

    // Year-by-year calculation
    const breakdown: {
      year: number;
      principalInvested: number;
      interestEarned: number;
      totalInterestEarned: number;
      futureValue: number;
    }[] = [];

    let currentVal = P;
    let totalInvestedSoFar = P;
    let accumulatedInterest = 0;

    for (let year = 1; year <= t; year++) {
      let yearStartingValue = currentVal;
      let yearInvested = 0;

      // Execute 12 months in the year
      for (let month = 1; month <= 12; month++) {
        // Add monthly contribution at start of month
        currentVal += PMT;
        yearInvested += PMT;
        totalInvestedSoFar += PMT;

        // Apply interest rate simulation of compounding n times per year
        // convert nominal rate compounded n times to effective monthly rate:
        // effective_monthly = (1 + r/n)^(n/12) - 1
        const monthlyRate = Math.pow(1 + r / n, n / 12) - 1;
        currentVal *= (1 + monthlyRate);
      }

      const interestEarnedThisYear = currentVal - yearStartingValue - yearInvested;
      accumulatedInterest += interestEarnedThisYear;

      breakdown.push({
        year,
        principalInvested: totalInvestedSoFar,
        interestEarned: interestEarnedThisYear,
        totalInterestEarned: accumulatedInterest,
        futureValue: currentVal,
      });
    }

    return {
      totalInvested: totalInvestedSoFar,
      totalInterest: accumulatedInterest,
      futureValue: currentVal,
      yearlyBreakdown: breakdown,
    };
  }, [initialPrincipal, monthlyContribution, interestRate, years, compoundFrequency]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="flex-1 space-y-6">
        <div className="space-y-2">
          <Label htmlFor="initialPrincipal">Initial Investment (₹)</Label>
          <Input
            id="initialPrincipal"
            type="number"
            value={initialPrincipal}
            onChange={(e) => setInitialPrincipal(Number(e.target.value))}
            className="text-lg h-12"
          />
          <input
            type="range"
            min="0"
            max="10000000"
            step="10000"
            value={initialPrincipal}
            onChange={(e) => setInitialPrincipal(Number(e.target.value))}
            className="w-full accent-primary h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="monthlyContribution">Monthly Contribution (₹)</Label>
          <Input
            id="monthlyContribution"
            type="number"
            value={monthlyContribution}
            onChange={(e) => setMonthlyContribution(Number(e.target.value))}
            className="text-lg h-12"
          />
          <input
            type="range"
            min="0"
            max="100000"
            step="1000"
            value={monthlyContribution}
            onChange={(e) => setMonthlyContribution(Number(e.target.value))}
            className="w-full accent-primary h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label htmlFor="interestRate">Interest Rate (% p.a.)</Label>
            <Input
              id="interestRate"
              type="number"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="h-12"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="years">Tenure (Years)</Label>
            <Input
              id="years"
              type="number"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="h-12"
            />
          </div>

          <div className="space-y-2">
            <Label>Compounding Frequency</Label>
            <Select value={compoundFrequency} onValueChange={(val) => val && setCompoundFrequency(val)}>
              <SelectTrigger className="h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="12">Monthly</SelectItem>
                <SelectItem value="4">Quarterly</SelectItem>
                <SelectItem value="2">Half-Yearly</SelectItem>
                <SelectItem value="1">Annually</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {yearlyBreakdown.length > 0 && (
          <div className="pt-6 border-t border-border">
            <h3 className="text-xl font-bold mb-4">Annual Growth Projection</h3>
            <div className="overflow-x-auto max-h-80 border rounded-xl bg-card">
              <table className="min-w-full text-sm text-left">
                <thead className="bg-muted text-muted-foreground uppercase text-xs sticky top-0">
                  <tr>
                    <th className="px-4 py-3">Year</th>
                    <th className="px-4 py-3">Invested Amount</th>
                    <th className="px-4 py-3">Interest Earned</th>
                    <th className="px-4 py-3">Accumulated Interest</th>
                    <th className="px-4 py-3">Future Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {yearlyBreakdown.map((row) => (
                    <tr key={row.year} className="hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3 font-semibold">Year {row.year}</td>
                      <td className="px-4 py-3">{formatCurrency(row.principalInvested)}</td>
                      <td className="px-4 py-3 text-green-600 dark:text-green-500">+{formatCurrency(row.interestEarned)}</td>
                      <td className="px-4 py-3 text-green-600 dark:text-green-500">{formatCurrency(row.totalInterestEarned)}</td>
                      <td className="px-4 py-3 font-bold">{formatCurrency(row.futureValue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <div className="w-full lg:w-1/3 bg-muted/50 p-6 rounded-2xl flex flex-col justify-center space-y-6 border border-border/50">
        <div>
          <p className="text-muted-foreground mb-1 text-sm font-medium">Future Value</p>
          <p className="text-4xl font-extrabold text-primary">{formatCurrency(futureValue)}</p>
        </div>
        <div>
          <p className="text-muted-foreground mb-1 text-sm font-medium">Invested Principal</p>
          <p className="text-xl font-bold">{formatCurrency(totalInvested)}</p>
        </div>
        <div>
          <p className="text-muted-foreground mb-1 text-sm font-medium">Total Interest Earned</p>
          <p className="text-xl font-bold text-green-600 dark:text-green-500">{formatCurrency(totalInterest)}</p>
        </div>
      </div>
    </div>
  );
}

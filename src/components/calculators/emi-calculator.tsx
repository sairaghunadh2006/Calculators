"use client";

import React, { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function EMICalculator() {
  const [principal, setPrincipal] = useState<number>(100000);
  const [rate, setRate] = useState<number>(10);
  const [tenure, setTenure] = useState<number>(12); // in months

  const { emi, totalInterest, totalPayment } = useMemo(() => {
    const p = principal;
    const r = rate / 12 / 100;
    const n = tenure;
    
    if (p <= 0 || n <= 0) {
      return { emi: 0, totalInterest: 0, totalPayment: 0 };
    }

    if (r <= 0) {
      return {
        emi: p / n,
        totalInterest: 0,
        totalPayment: p
      };
    }

    const emiCalc = p * r * (Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1));
    const totalPay = emiCalc * n;
    const interest = totalPay - p;

    return {
      emi: emiCalc,
      totalInterest: interest,
      totalPayment: totalPay
    };
  }, [principal, rate, tenure]);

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
          <Label htmlFor="principal">Loan Amount</Label>
          <div className="flex items-center gap-4">
            <Input
              id="principal"
              type="number"
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="text-lg"
            />
          </div>
          <input
            type="range"
            min="10000"
            max="10000000"
            step="10000"
            value={principal}
            onChange={(e) => setPrincipal(Number(e.target.value))}
            className="w-full accent-primary h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="rate">Interest Rate (% p.a.)</Label>
          <div className="flex items-center gap-4">
            <Input
              id="rate"
              type="number"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="text-lg"
            />
          </div>
          <input
            type="range"
            min="1"
            max="30"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full accent-primary h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="tenure">Loan Tenure (Months)</Label>
          <div className="flex items-center gap-4">
            <Input
              id="tenure"
              type="number"
              value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
              className="text-lg"
            />
          </div>
          <input
            type="range"
            min="1"
            max="360"
            step="1"
            value={tenure}
            onChange={(e) => setTenure(Number(e.target.value))}
            className="w-full accent-primary h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>

      <div className="w-full md:w-1/3 bg-muted/50 p-6 rounded-2xl flex flex-col justify-center space-y-6 border border-border/50">
        <div>
          <p className="text-muted-foreground mb-1 text-sm font-medium">Monthly EMI</p>
          <p className="text-4xl font-extrabold text-primary">{formatCurrency(emi)}</p>
        </div>
        <div>
          <p className="text-muted-foreground mb-1 text-sm font-medium">Principal Amount</p>
          <p className="text-xl font-bold">{formatCurrency(principal)}</p>
        </div>
        <div>
          <p className="text-muted-foreground mb-1 text-sm font-medium">Total Interest</p>
          <p className="text-xl font-bold">{formatCurrency(totalInterest)}</p>
        </div>
        <div className="pt-4 border-t border-border">
          <p className="text-muted-foreground mb-1 text-sm font-medium">Total Amount Payable</p>
          <p className="text-2xl font-bold">{formatCurrency(totalPayment)}</p>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(2000000);
  const [interestRate, setInterestRate] = useState<number>(8.5);
  const [loanTenureYears, setLoanTenureYears] = useState<number>(15);

  const { monthlyPayment, totalInterest, totalPayment, schedule } = useMemo(() => {
    const P = loanAmount;
    const annualR = interestRate;
    const r = annualR / 12 / 100;
    const n = loanTenureYears * 12;

    if (P <= 0 || loanTenureYears <= 0) {
      return { monthlyPayment: 0, totalInterest: 0, totalPayment: 0, schedule: [] };
    }

    let pmt = 0;
    if (r <= 0) {
      pmt = P / n;
    } else {
      pmt = P * r * (Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1));
    }

    const totalPay = pmt * n;
    const totalInt = totalPay - P;

    // Build yearly schedule
    const yearlySchedule: {
      year: number;
      principalPaid: number;
      interestPaid: number;
      totalPaid: number;
      remainingBalance: number;
    }[] = [];

    let remaining = P;
    for (let year = 1; year <= loanTenureYears; year++) {
      let principalPaidThisYear = 0;
      let interestPaidThisYear = 0;

      for (let month = 1; month <= 12; month++) {
        const interestPaidThisMonth = r <= 0 ? 0 : remaining * r;
        const principalPaidThisMonth = pmt - interestPaidThisMonth;
        
        principalPaidThisYear += principalPaidThisMonth;
        interestPaidThisYear += interestPaidThisMonth;
        remaining -= principalPaidThisMonth;
        if (remaining < 0) remaining = 0;
      }

      yearlySchedule.push({
        year,
        principalPaid: principalPaidThisYear,
        interestPaid: interestPaidThisYear,
        totalPaid: principalPaidThisYear + interestPaidThisYear,
        remainingBalance: remaining,
      });
    }

    return {
      monthlyPayment: pmt,
      totalInterest: totalInt,
      totalPayment: totalPay,
      schedule: yearlySchedule,
    };
  }, [loanAmount, interestRate, loanTenureYears]);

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
          <Label htmlFor="loanAmount">Loan Amount (₹)</Label>
          <Input
            id="loanAmount"
            type="number"
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
            className="text-lg h-12"
          />
          <input
            type="range"
            min="100000"
            max="50000000"
            step="100000"
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
            className="w-full accent-primary h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="interestRate">Interest Rate (% p.a.)</Label>
          <Input
            id="interestRate"
            type="number"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="text-lg h-12"
          />
          <input
            type="range"
            min="1"
            max="30"
            step="0.1"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="w-full accent-primary h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="loanTenureYears">Loan Tenure (Years)</Label>
          <Input
            id="loanTenureYears"
            type="number"
            value={loanTenureYears}
            onChange={(e) => setLoanTenureYears(Number(e.target.value))}
            className="text-lg h-12"
          />
          <input
            type="range"
            min="1"
            max="30"
            step="1"
            value={loanTenureYears}
            onChange={(e) => setLoanTenureYears(Number(e.target.value))}
            className="w-full accent-primary h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
          />
        </div>

        {schedule.length > 0 && (
          <div className="pt-6 border-t border-border">
            <h3 className="text-xl font-bold mb-4">Amortization Schedule (Yearly)</h3>
            <div className="overflow-x-auto max-h-80 border rounded-xl bg-card">
              <table className="min-w-full text-sm text-left">
                <thead className="bg-muted text-muted-foreground uppercase text-xs sticky top-0">
                  <tr>
                    <th className="px-4 py-3">Year</th>
                    <th className="px-4 py-3">Principal</th>
                    <th className="px-4 py-3">Interest</th>
                    <th className="px-4 py-3">Total Paid</th>
                    <th className="px-4 py-3">Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {schedule.map((row) => (
                    <tr key={row.year} className="hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3 font-semibold">Year {row.year}</td>
                      <td className="px-4 py-3">{formatCurrency(row.principalPaid)}</td>
                      <td className="px-4 py-3 text-red-500">{formatCurrency(row.interestPaid)}</td>
                      <td className="px-4 py-3 font-semibold">{formatCurrency(row.totalPaid)}</td>
                      <td className="px-4 py-3">{formatCurrency(row.remainingBalance)}</td>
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
          <p className="text-muted-foreground mb-1 text-sm font-medium">Monthly EMI</p>
          <p className="text-4xl font-extrabold text-primary">{formatCurrency(monthlyPayment)}</p>
        </div>
        <div>
          <p className="text-muted-foreground mb-1 text-sm font-medium">Principal Amount</p>
          <p className="text-xl font-bold">{formatCurrency(loanAmount)}</p>
        </div>
        <div>
          <p className="text-muted-foreground mb-1 text-sm font-medium">Total Interest</p>
          <p className="text-xl font-bold text-red-500">{formatCurrency(totalInterest)}</p>
        </div>
        <div className="pt-4 border-t border-border">
          <p className="text-muted-foreground mb-1 text-sm font-medium">Total Cost of Loan</p>
          <p className="text-2xl font-bold">{formatCurrency(totalPayment)}</p>
        </div>
      </div>
    </div>
  );
}

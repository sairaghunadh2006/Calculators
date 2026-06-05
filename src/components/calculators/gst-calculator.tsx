"use client";

import React, { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

export function GSTCalculator() {
  const [amount, setAmount] = useState<number>(1000);
  const [gstRate, setGstRate] = useState<number>(18);
  const [mode, setMode] = useState<"exclusive" | "inclusive">("exclusive");

  const { netAmount, gstAmount, totalAmount } = useMemo(() => {
    if (amount <= 0) {
      return { netAmount: 0, gstAmount: 0, totalAmount: 0 };
    }

    let net, gst, total;

    if (mode === "exclusive") {
      net = amount;
      gst = (amount * gstRate) / 100;
      total = net + gst;
    } else {
      total = amount;
      gst = amount - (amount * (100 / (100 + gstRate)));
      net = total - gst;
    }

    return {
      netAmount: net,
      gstAmount: gst,
      totalAmount: total
    };
  }, [amount, gstRate, mode]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  const gstRates = [3, 5, 12, 18, 28];

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <div className="flex-1 space-y-8">
        <Tabs value={mode} onValueChange={(v) => setMode(v as any)} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="exclusive">GST Exclusive</TabsTrigger>
            <TabsTrigger value="inclusive">GST Inclusive</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="space-y-4">
          <Label htmlFor="amount">
            {mode === "exclusive" ? "Net Amount (Before GST)" : "Total Amount (After GST)"}
          </Label>
          <Input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="text-lg h-12"
          />
        </div>

        <div className="space-y-4">
          <Label>Select GST Rate (%)</Label>
          <div className="flex flex-wrap gap-3">
            {gstRates.map((rate) => (
              <Badge
                key={rate}
                variant={gstRate === rate ? "default" : "outline"}
                className="cursor-pointer text-base px-4 py-1.5"
                onClick={() => setGstRate(rate)}
              >
                {rate}%
              </Badge>
            ))}
          </div>
          <div className="flex items-center gap-4 pt-2">
            <Input
              type="number"
              value={gstRate}
              onChange={(e) => setGstRate(Number(e.target.value))}
              className="w-24"
            />
            <span className="text-muted-foreground">% Custom Rate</span>
          </div>
        </div>
      </div>

      <div className="w-full md:w-1/3 bg-muted/50 p-6 rounded-2xl flex flex-col justify-center space-y-6 border border-border/50">
        <div>
          <p className="text-muted-foreground mb-1 text-sm font-medium">Net Amount</p>
          <p className="text-2xl font-bold">{formatCurrency(netAmount)}</p>
        </div>
        <div>
          <p className="text-muted-foreground mb-1 text-sm font-medium">GST Amount ({gstRate}%)</p>
          <p className="text-2xl font-bold text-orange-500">{formatCurrency(gstAmount)}</p>
          <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
            <div>CGST: {formatCurrency(gstAmount / 2)}</div>
            <div>SGST: {formatCurrency(gstAmount / 2)}</div>
          </div>
        </div>
        <div className="pt-4 border-t border-border">
          <p className="text-muted-foreground mb-1 text-sm font-medium">Total Amount</p>
          <p className="text-4xl font-extrabold text-primary">{formatCurrency(totalAmount)}</p>
        </div>
      </div>
    </div>
  );
}

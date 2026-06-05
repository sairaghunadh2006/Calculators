"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function PercentageCalculator() {
  const [activeTab, setActiveTab] = useState<string>("of");

  // Tab 1: What is X% of Y?
  const [p1, setP1] = useState<number>(10);
  const [y1, setY1] = useState<number>(100);
  const result1 = (p1 * y1) / 100;

  // Tab 2: X is what percent of Y?
  const [x2, setX2] = useState<number>(25);
  const [y2, setY2] = useState<number>(200);
  const result2 = y2 !== 0 ? (x2 / y2) * 100 : 0;

  // Tab 3: Percentage increase/decrease from X to Y?
  const [x3, setX3] = useState<number>(100);
  const [y3, setY3] = useState<number>(150);
  const result3 = x3 !== 0 ? ((y3 - x3) / x3) * 100 : 0;

  // Tab 4: Add/Subtract percentage
  const [val4, setVal4] = useState<number>(100);
  const [p4, setP4] = useState<number>(10);
  const result4Add = val4 + (val4 * p4) / 100;
  const result4Sub = val4 - (val4 * p4) / 100;

  const formatNumber = (num: number) => {
    return Number(num.toFixed(4)).toString();
  };

  return (
    <div className="space-y-8">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto p-1 bg-muted rounded-xl">
          <TabsTrigger value="of" className="py-2.5 rounded-lg text-sm font-medium transition-all">X% of Y</TabsTrigger>
          <TabsTrigger value="isWhatPercent" className="py-2.5 rounded-lg text-sm font-medium transition-all">X is What % of Y</TabsTrigger>
          <TabsTrigger value="change" className="py-2.5 rounded-lg text-sm font-medium transition-all">% Inc/Dec</TabsTrigger>
          <TabsTrigger value="addSubtract" className="py-2.5 rounded-lg text-sm font-medium transition-all">Add/Sub %</TabsTrigger>
        </TabsList>

        <div className="mt-8 bg-card rounded-2xl border border-border p-6 md:p-8">
          <TabsContent value="of" className="mt-0 focus-visible:outline-none">
            <div className="flex flex-col md:flex-row md:items-end gap-6">
              <div className="flex-1 space-y-2">
                <Label htmlFor="p1">What is (%)</Label>
                <Input
                  id="p1"
                  type="number"
                  value={p1}
                  onChange={(e) => setP1(Number(e.target.value))}
                  className="text-lg h-12"
                />
              </div>
              <div className="flex-1 space-y-2">
                <Label htmlFor="y1">of</Label>
                <Input
                  id="y1"
                  type="number"
                  value={y1}
                  onChange={(e) => setY1(Number(e.target.value))}
                  className="text-lg h-12"
                />
              </div>
              <div className="w-full md:w-1/3 bg-primary/5 border border-primary/10 p-4 rounded-xl flex flex-col justify-center text-center">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Result</p>
                <p className="text-2xl font-bold text-primary">{formatNumber(result1)}</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground italic">
              Formula: ({p1} / 100) &times; {y1} = {formatNumber(result1)}
            </p>
          </TabsContent>

          <TabsContent value="isWhatPercent" className="mt-0 focus-visible:outline-none">
            <div className="flex flex-col md:flex-row md:items-end gap-6">
              <div className="flex-1 space-y-2">
                <Label htmlFor="x2">Number</Label>
                <Input
                  id="x2"
                  type="number"
                  value={x2}
                  onChange={(e) => setX2(Number(e.target.value))}
                  className="text-lg h-12"
                />
              </div>
              <div className="flex-1 space-y-2">
                <Label htmlFor="y2">is what percentage of</Label>
                <Input
                  id="y2"
                  type="number"
                  value={y2}
                  onChange={(e) => setY2(Number(e.target.value))}
                  className="text-lg h-12"
                />
              </div>
              <div className="w-full md:w-1/3 bg-primary/5 border border-primary/10 p-4 rounded-xl flex flex-col justify-center text-center">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Result</p>
                <p className="text-2xl font-bold text-primary">{formatNumber(result2)}%</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground italic">
              Formula: ({x2} / {y2}) &times; 100 = {formatNumber(result2)}%
            </p>
          </TabsContent>

          <TabsContent value="change" className="mt-0 focus-visible:outline-none">
            <div className="flex flex-col md:flex-row md:items-end gap-6">
              <div className="flex-1 space-y-2">
                <Label htmlFor="x3">From Value (X)</Label>
                <Input
                  id="x3"
                  type="number"
                  value={x3}
                  onChange={(e) => setX3(Number(e.target.value))}
                  className="text-lg h-12"
                />
              </div>
              <div className="flex-1 space-y-2">
                <Label htmlFor="y3">To Value (Y)</Label>
                <Input
                  id="y3"
                  type="number"
                  value={y3}
                  onChange={(e) => setY3(Number(e.target.value))}
                  className="text-lg h-12"
                />
              </div>
              <div className="w-full md:w-1/3 bg-primary/5 border border-primary/10 p-4 rounded-xl flex flex-col justify-center text-center">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                  {result3 >= 0 ? "Percentage Increase" : "Percentage Decrease"}
                </p>
                <p className={`text-2xl font-bold ${result3 >= 0 ? "text-green-600 dark:text-green-500" : "text-red-500"}`}>
                  {result3 >= 0 ? "+" : ""}{formatNumber(result3)}%
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground italic">
              Formula: (({y3} - {x3}) / {x3}) &times; 100 = {formatNumber(result3)}%
            </p>
          </TabsContent>

          <TabsContent value="addSubtract" className="mt-0 focus-visible:outline-none">
            <div className="flex flex-col md:flex-row md:items-end gap-6">
              <div className="flex-1 space-y-2">
                <Label htmlFor="val4">Base Value</Label>
                <Input
                  id="val4"
                  type="number"
                  value={val4}
                  onChange={(e) => setVal4(Number(e.target.value))}
                  className="text-lg h-12"
                />
              </div>
              <div className="flex-1 space-y-2">
                <Label htmlFor="p4">Percentage (%)</Label>
                <Input
                  id="p4"
                  type="number"
                  value={p4}
                  onChange={(e) => setP4(Number(e.target.value))}
                  className="text-lg h-12"
                />
              </div>
              <div className="w-full md:w-1/3 flex gap-4">
                <div className="flex-1 bg-green-500/5 border border-green-500/10 p-3 rounded-xl text-center">
                  <p className="text-xs text-muted-foreground font-semibold">Added (+)</p>
                  <p className="text-xl font-bold text-green-600 dark:text-green-500">{formatNumber(result4Add)}</p>
                </div>
                <div className="flex-1 bg-red-500/5 border border-red-500/10 p-3 rounded-xl text-center">
                  <p className="text-xs text-muted-foreground font-semibold">Subtracted (-)</p>
                  <p className="text-xl font-bold text-red-500">{formatNumber(result4Sub)}</p>
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground italic">
              Formula: Base &plusmn; (Base &times; Percentage / 100)
            </p>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}

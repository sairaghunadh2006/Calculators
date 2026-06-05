"use client";

import React, { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function BMICalculator() {
  const [unitSystem, setUnitSystem] = useState<"metric" | "imperial">("metric");
  
  // Metric
  const [weightKg, setWeightKg] = useState<number>(70);
  const [heightCm, setHeightCm] = useState<number>(170);
  
  // Imperial
  const [weightLbs, setWeightLbs] = useState<number>(150);
  const [heightFt, setHeightFt] = useState<number>(5);
  const [heightIn, setHeightIn] = useState<number>(7);

  const { bmi, category, color } = useMemo(() => {
    let calculatedBmi = 0;

    if (unitSystem === "metric") {
      if (heightCm > 0 && weightKg > 0) {
        const heightM = heightCm / 100;
        calculatedBmi = weightKg / (heightM * heightM);
      }
    } else {
      const totalInches = (heightFt * 12) + heightIn;
      if (totalInches > 0 && weightLbs > 0) {
        calculatedBmi = 703 * (weightLbs / (totalInches * totalInches));
      }
    }

    let cat = "";
    let col = "";

    if (calculatedBmi === 0) {
      cat = "Invalid Input";
      col = "text-muted-foreground";
    } else if (calculatedBmi < 18.5) {
      cat = "Underweight";
      col = "text-blue-500";
    } else if (calculatedBmi >= 18.5 && calculatedBmi < 24.9) {
      cat = "Normal Weight";
      col = "text-green-500";
    } else if (calculatedBmi >= 25 && calculatedBmi < 29.9) {
      cat = "Overweight";
      col = "text-amber-500";
    } else {
      cat = "Obese";
      col = "text-red-500";
    }

    return {
      bmi: calculatedBmi.toFixed(1),
      category: cat,
      color: col
    };
  }, [unitSystem, weightKg, heightCm, weightLbs, heightFt, heightIn]);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <div className="flex-1 space-y-8">
        <Tabs value={unitSystem} onValueChange={(v) => setUnitSystem(v as any)} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="metric">Metric (kg, cm)</TabsTrigger>
            <TabsTrigger value="imperial">Imperial (lbs, ft)</TabsTrigger>
          </TabsList>
        </Tabs>

        {unitSystem === "metric" ? (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="weight-kg">Weight (kg)</Label>
              <Input
                id="weight-kg"
                type="number"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="text-lg h-12"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="height-cm">Height (cm)</Label>
              <Input
                id="height-cm"
                type="number"
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="text-lg h-12"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="weight-lbs">Weight (lbs)</Label>
              <Input
                id="weight-lbs"
                type="number"
                value={weightLbs}
                onChange={(e) => setWeightLbs(Number(e.target.value))}
                className="text-lg h-12"
              />
            </div>
            <div className="space-y-2">
              <Label>Height</Label>
              <div className="flex gap-4">
                <div className="flex-1">
                  <Label htmlFor="height-ft" className="text-xs text-muted-foreground">Feet</Label>
                  <Input
                    id="height-ft"
                    type="number"
                    value={heightFt}
                    onChange={(e) => setHeightFt(Number(e.target.value))}
                    className="text-lg h-12 mt-1"
                  />
                </div>
                <div className="flex-1">
                  <Label htmlFor="height-in" className="text-xs text-muted-foreground">Inches</Label>
                  <Input
                    id="height-in"
                    type="number"
                    value={heightIn}
                    onChange={(e) => setHeightIn(Number(e.target.value))}
                    className="text-lg h-12 mt-1"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="w-full md:w-1/3 bg-muted/50 p-6 rounded-2xl flex flex-col justify-center space-y-6 border border-border/50 text-center">
        <div>
          <p className="text-muted-foreground mb-2 text-sm font-medium uppercase tracking-wider">Your BMI</p>
          <p className="text-6xl font-extrabold mb-2">{bmi}</p>
          <p className={`text-xl font-bold ${color}`}>{category}</p>
        </div>
        
        <div className="pt-6 border-t border-border mt-4 text-left text-sm text-muted-foreground space-y-2">
          <p className="font-semibold text-foreground mb-3">BMI Categories:</p>
          <div className="flex justify-between items-center"><span className="text-blue-500">Underweight</span> <span>&lt; 18.5</span></div>
          <div className="flex justify-between items-center"><span className="text-green-500">Normal</span> <span>18.5 - 24.9</span></div>
          <div className="flex justify-between items-center"><span className="text-amber-500">Overweight</span> <span>25 - 29.9</span></div>
          <div className="flex justify-between items-center"><span className="text-red-500">Obese</span> <span>&ge; 30</span></div>
        </div>
      </div>
    </div>
  );
}

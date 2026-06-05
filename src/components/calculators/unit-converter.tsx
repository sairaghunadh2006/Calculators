"use client";

import React, { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type CategoryType = "length" | "weight" | "temperature";

export function UnitConverter() {
  const [category, setCategory] = useState<CategoryType>("length");
  const [val, setVal] = useState<number>(1);
  const [fromUnit, setFromUnit] = useState<string>("m");
  const [toUnit, setToUnit] = useState<string>("ft");

  const units = useMemo(() => {
    switch (category) {
      case "length":
        return [
          { label: "Meters (m)", val: "m" },
          { label: "Kilometers (km)", val: "km" },
          { label: "Centimeters (cm)", val: "cm" },
          { label: "Millimeters (mm)", val: "mm" },
          { label: "Miles (mi)", val: "mi" },
          { label: "Yards (yd)", val: "yd" },
          { label: "Feet (ft)", val: "ft" },
          { label: "Inches (in)", val: "in" },
        ];
      case "weight":
        return [
          { label: "Kilograms (kg)", val: "kg" },
          { label: "Grams (g)", val: "g" },
          { label: "Pounds (lbs)", val: "lbs" },
          { label: "Ounces (oz)", val: "oz" },
        ];
      case "temperature":
        return [
          { label: "Celsius (°C)", val: "C" },
          { label: "Fahrenheit (°F)", val: "F" },
          { label: "Kelvin (K)", val: "K" },
        ];
    }
  }, [category]);

  // Adjust units when category changes to avoid invalid unit mismatches
  React.useEffect(() => {
    if (category === "length") {
      setFromUnit("m");
      setToUnit("ft");
    } else if (category === "weight") {
      setFromUnit("kg");
      setToUnit("lbs");
    } else if (category === "temperature") {
      setFromUnit("C");
      setToUnit("F");
    }
  }, [category]);

  const outputValue = useMemo(() => {
    if (isNaN(val)) return 0;
    
    // Length conversions (base unit: meter)
    const lengthFactors: { [key: string]: number } = {
      m: 1,
      km: 1000,
      cm: 0.01,
      mm: 0.001,
      mi: 1609.344,
      yd: 0.9144,
      ft: 0.3048,
      in: 0.0254,
    };

    // Weight conversions (base unit: kilogram)
    const weightFactors: { [key: string]: number } = {
      kg: 1,
      g: 0.001,
      lbs: 0.45359237,
      oz: 0.028349523,
    };

    if (category === "length") {
      const valueInMeters = val * (lengthFactors[fromUnit] || 1);
      return valueInMeters / (lengthFactors[toUnit] || 1);
    }

    if (category === "weight") {
      const valueInKg = val * (weightFactors[fromUnit] || 1);
      return valueInKg / (weightFactors[toUnit] || 1);
    }

    if (category === "temperature") {
      // Base unit: Celsius
      let tempInC = val;
      if (fromUnit === "F") {
        tempInC = (val - 32) * (5 / 9);
      } else if (fromUnit === "K") {
        tempInC = val - 273.15;
      }

      // Convert from Celsius to target
      if (toUnit === "C") return tempInC;
      if (toUnit === "F") return tempInC * (9 / 5) + 32;
      if (toUnit === "K") return tempInC + 273.15;
    }

    return val;
  }, [category, val, fromUnit, toUnit]);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <div className="flex-1 space-y-6">
        <div className="space-y-2">
          <Label>Select Category</Label>
          <Select value={category} onValueChange={(v) => v && setCategory(v as CategoryType)}>
            <SelectTrigger className="h-12 w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="length">Length</SelectItem>
              <SelectItem value="weight">Weight</SelectItem>
              <SelectItem value="temperature">Temperature</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label>From Unit</Label>
            <Select value={fromUnit} onValueChange={(v) => v && setFromUnit(v)}>
              <SelectTrigger className="h-12 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {units.map((unit) => (
                  <SelectItem key={unit.val} value={unit.val}>
                    {unit.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>To Unit</Label>
            <Select value={toUnit} onValueChange={(v) => v && setToUnit(v)}>
              <SelectTrigger className="h-12 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {units.map((unit) => (
                  <SelectItem key={unit.val} value={unit.val}>
                    {unit.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="inputValue">Input Value</Label>
          <Input
            id="inputValue"
            type="number"
            value={val}
            onChange={(e) => setVal(Number(e.target.value))}
            className="text-lg h-12"
          />
        </div>
      </div>

      <div className="w-full md:w-1/3 bg-muted/50 p-6 rounded-2xl flex flex-col justify-center space-y-4 border border-border/50 text-center">
        <div>
          <p className="text-muted-foreground mb-1 text-sm font-medium uppercase tracking-wider">Converted Value</p>
          <p className="text-4xl font-extrabold text-primary break-all">
            {Number(outputValue.toFixed(6)).toString()}
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            {fromUnit.toUpperCase()} to {toUnit.toUpperCase()}
          </p>
        </div>
      </div>
    </div>
  );
}

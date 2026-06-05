"use client";

import React, { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function MacroCalculator() {
  const [age, setAge] = useState<number>(25);
  const [gender, setGender] = useState<string>("male");
  const [weight, setWeight] = useState<number>(70); // kg
  const [height, setHeight] = useState<number>(175); // cm
  const [activity, setActivity] = useState<string>("1.55"); // Moderate
  const [goal, setGoal] = useState<string>("maintain");

  const results = useMemo(() => {
    const w = weight;
    const h = height;
    const a = age;
    const activityFactor = Number(activity);

    if (w <= 0 || h <= 0 || a <= 0) {
      return { calories: 0, protein: 0, carbs: 0, fat: 0 };
    }

    // Mifflin-St Jeor Equation
    let bmr = 0;
    if (gender === "male") {
      bmr = 10 * w + 6.25 * h - 5 * a + 5;
    } else {
      bmr = 10 * w + 6.25 * h - 5 * a - 161;
    }

    const tdee = bmr * activityFactor;
    
    let targetCal = tdee;
    if (goal === "lose") {
      targetCal -= 500;
    } else if (goal === "gain") {
      targetCal += 500;
    }

    if (targetCal < 1200) targetCal = 1200; // Safe minimum calorie limit

    // Balanced split: 30% Protein, 40% Carbs, 30% Fat
    const pGrams = (targetCal * 0.30) / 4;
    const cGrams = (targetCal * 0.40) / 4;
    const fGrams = (targetCal * 0.30) / 9;

    return {
      calories: Math.round(targetCal),
      protein: Math.round(pGrams),
      carbs: Math.round(cGrams),
      fat: Math.round(fGrams),
    };
  }, [age, gender, weight, height, activity, goal]);

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="age">Age (Years)</Label>
            <Input
              id="age"
              type="number"
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="h-12 text-lg"
            />
          </div>

          <div className="space-y-2">
            <Label>Gender</Label>
            <Select value={gender} onValueChange={(v) => v && setGender(v)}>
              <SelectTrigger className="h-12 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="weight">Weight (kg)</Label>
            <Input
              id="weight"
              type="number"
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="h-12 text-lg"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="height">Height (cm)</Label>
            <Input
              id="height"
              type="number"
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              className="h-12 text-lg"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label>Activity Level</Label>
            <Select value={activity} onValueChange={(v) => v && setActivity(v)}>
              <SelectTrigger className="h-12 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1.2">Sedentary (Little/no exercise)</SelectItem>
                <SelectItem value="1.375">Light (1-3 days/week)</SelectItem>
                <SelectItem value="1.55">Moderate (3-5 days/week)</SelectItem>
                <SelectItem value="1.725">Active (6-7 days/week)</SelectItem>
                <SelectItem value="1.9">Extreme (Athletic training)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Your Goal</Label>
            <Select value={goal} onValueChange={(v) => v && setGoal(v)}>
              <SelectTrigger className="h-12 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="lose">Weight Loss (-500 kcal)</SelectItem>
                <SelectItem value="maintain">Maintain Weight</SelectItem>
                <SelectItem value="gain">Muscle Gain (+500 kcal)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/3 bg-muted/50 p-6 rounded-2xl flex flex-col justify-center space-y-6 border border-border/50">
        <div className="text-center">
          <p className="text-muted-foreground mb-1 text-sm font-medium uppercase tracking-wider">Target Calorie Intake</p>
          <p className="text-5xl font-extrabold text-primary">{results.calories.toLocaleString()} <span className="text-lg font-medium text-muted-foreground">kcal</span></p>
        </div>

        <div className="space-y-4 pt-4 border-t border-border">
          <div className="space-y-1">
            <div className="flex justify-between text-sm font-semibold">
              <span>Protein</span>
              <span className="text-primary">{results.protein}g</span>
            </div>
            <div className="h-2.5 w-full bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: "30%" }} />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-sm font-semibold">
              <span>Carbohydrates</span>
              <span className="text-orange-500">{results.carbs}g</span>
            </div>
            <div className="h-2.5 w-full bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-orange-500 rounded-full" style={{ width: "40%" }} />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-sm font-semibold">
              <span>Fats</span>
              <span className="text-amber-500">{results.fat}g</span>
            </div>
            <div className="h-2.5 w-full bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: "30%" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

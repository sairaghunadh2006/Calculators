"use client";

import React, { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, Clock, Cake } from "lucide-react";

export function AgeCalculator() {
  const [dob, setDob] = useState<string>("2000-01-01");
  const [ageAtDate, setAgeAtDate] = useState<string>(
    new Date().toISOString().split("T")[0]
  );

  const results = useMemo(() => {
    if (!dob || !ageAtDate) return null;

    const birth = new Date(dob);
    const target = new Date(ageAtDate);

    if (isNaN(birth.getTime()) || isNaN(target.getTime()) || birth > target) {
      return null;
    }

    // Age calculation
    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    if (days < 0) {
      months -= 1;
      // Get days in previous month
      const prevMonth = new Date(target.getFullYear(), target.getMonth(), 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years -= 1;
      months += 12;
    }

    // Total stats
    const diffMs = target.getTime() - birth.getTime();
    const totalSeconds = Math.floor(diffMs / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = (target.getFullYear() - birth.getFullYear()) * 12 + (target.getMonth() - birth.getMonth());

    // Next Birthday countdown
    const nextBDay = new Date(target.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBDay < target) {
      nextBDay.setFullYear(target.getFullYear() + 1);
    }
    const nextBDayDiff = nextBDay.getTime() - target.getTime();
    const daysToNextBDay = Math.ceil(nextBDayDiff / (1000 * 60 * 60 * 24));
    
    // Day of birth
    const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const birthDayOfWeek = weekdays[birth.getDay()];

    return {
      years,
      months,
      days,
      totalMonths,
      totalWeeks,
      totalDays,
      totalHours,
      totalMinutes,
      totalSeconds,
      daysToNextBDay,
      birthDayOfWeek
    };
  }, [dob, ageAtDate]);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <div className="flex-1 space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="dob">Date of Birth</Label>
            <div className="relative">
              <Input
                id="dob"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="text-lg h-12"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="ageAtDate">Age at the Date of</Label>
            <div className="relative">
              <Input
                id="ageAtDate"
                type="date"
                value={ageAtDate}
                onChange={(e) => setAgeAtDate(e.target.value)}
                className="text-lg h-12"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="w-full md:w-1/3 bg-muted/50 p-6 rounded-2xl flex flex-col justify-center space-y-6 border border-border/50">
        {results ? (
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-muted-foreground mb-1 text-sm font-medium uppercase tracking-wider">Your Exact Age</p>
              <div className="flex justify-center items-baseline gap-2">
                <span className="text-4xl font-extrabold text-primary">{results.years}</span>
                <span className="text-muted-foreground text-sm font-medium">years</span>
                <span className="text-4xl font-extrabold text-primary">{results.months}</span>
                <span className="text-muted-foreground text-sm font-medium">months</span>
                <span className="text-4xl font-extrabold text-primary">{results.days}</span>
                <span className="text-muted-foreground text-sm font-medium">days</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">Born on a <span className="font-semibold text-foreground">{results.birthDayOfWeek}</span></p>
            </div>

            <div className="pt-4 border-t border-border space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground flex items-center gap-1.5"><Cake className="w-4 h-4 text-primary" /> Next Birthday</span>
                <span className="font-bold text-foreground">{results.daysToNextBDay} days left</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground flex items-center gap-1.5"><Calendar className="w-4 h-4 text-primary" /> Total Months</span>
                <span className="font-semibold">{results.totalMonths.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground flex items-center gap-1.5"><Clock className="w-4 h-4 text-primary" /> Total Weeks</span>
                <span className="font-semibold">{results.totalWeeks.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground flex items-center gap-1.5"><Clock className="w-4 h-4 text-primary" /> Total Days</span>
                <span className="font-semibold">{results.totalDays.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground flex items-center gap-1.5"><Clock className="w-4 h-4 text-primary" /> Total Hours</span>
                <span className="font-semibold">{results.totalHours.toLocaleString()}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            Please enter a valid Date of Birth which is before the target date.
          </div>
        )}
      </div>
    </div>
  );
}

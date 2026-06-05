"use client";

import React, { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash } from "lucide-react";

interface Course {
  id: string;
  name: string;
  credits: number;
  grade: string;
}

const GRADE_VALUES: { [key: string]: number } = {
  "A+": 4.0,
  "A": 4.0,
  "A-": 3.7,
  "B+": 3.3,
  "B": 3.0,
  "B-": 2.7,
  "C+": 2.3,
  "C": 2.0,
  "D": 1.0,
  "F": 0.0,
};

export function GPACalculator() {
  const [courses, setCourses] = useState<Course[]>([
    { id: "1", name: "Course 1", credits: 3, grade: "A" },
    { id: "2", name: "Course 2", credits: 4, grade: "B+" },
    { id: "3", name: "Course 3", credits: 3, grade: "A-" },
  ]);

  const addCourse = () => {
    const newId = (Math.max(...courses.map((c) => Number(c.id)), 0) + 1).toString();
    setCourses((prev) => [
      ...prev,
      { id: newId, name: `Course ${newId}`, credits: 3, grade: "A" },
    ]);
  };

  const removeCourse = (id: string) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  const updateCourse = (id: string, field: keyof Course, val: any) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: val } : c))
    );
  };

  const { gpa, totalCredits } = useMemo(() => {
    let sumPoints = 0;
    let sumCredits = 0;

    courses.forEach((c) => {
      const gValue = GRADE_VALUES[c.grade] ?? 0;
      sumPoints += gValue * c.credits;
      sumCredits += c.credits;
    });

    return {
      gpa: sumCredits > 0 ? sumPoints / sumCredits : 0,
      totalCredits: sumCredits,
    };
  }, [courses]);

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="flex-1 space-y-6">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">Your Course Tracker</h3>
            <Button onClick={addCourse} size="sm">
              Add Course
            </Button>
          </div>

          <div className="space-y-4">
            {courses.map((course) => (
              <div key={course.id} className="flex flex-col md:flex-row items-stretch md:items-center gap-4 bg-muted/30 p-4 rounded-xl border border-border/50">
                <div className="w-full md:flex-1 md:min-w-[200px] min-w-0">
                  <Label htmlFor={`name-${course.id}`} className="sr-only">Course Name</Label>
                  <Input
                    id={`name-${course.id}`}
                    value={course.name}
                    onChange={(e) => updateCourse(course.id, "name", e.target.value)}
                    placeholder="Course Name"
                    className="h-10 w-full"
                  />
                </div>
                <div className="w-full md:w-32">
                  <Label htmlFor={`credits-${course.id}`} className="sr-only">Credits</Label>
                  <Select
                    value={course.credits.toString()}
                    onValueChange={(val) => updateCourse(course.id, "credits", Number(val))}
                  >
                    <SelectTrigger id={`credits-${course.id}`} className="h-10 w-full">
                      <SelectValue placeholder="Credits" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 Credit</SelectItem>
                      <SelectItem value="2">2 Credits</SelectItem>
                      <SelectItem value="3">3 Credits</SelectItem>
                      <SelectItem value="4">4 Credits</SelectItem>
                      <SelectItem value="5">5 Credits</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="w-full md:w-32">
                  <Label htmlFor={`grade-${course.id}`} className="sr-only">Grade</Label>
                  <Select
                    value={course.grade}
                    onValueChange={(val) => val && updateCourse(course.id, "grade", val)}
                  >
                    <SelectTrigger id={`grade-${course.id}`} className="h-10 w-full">
                      <SelectValue placeholder="Grade" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(GRADE_VALUES).map((gr) => (
                        <SelectItem key={gr} value={gr}>
                          Grade {gr}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={() => removeCourse(course.id)}
                  disabled={courses.length <= 1}
                  className="h-10 w-10 shrink-0"
                >
                  <Trash className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/3 bg-muted/50 p-6 rounded-2xl flex flex-col justify-center space-y-4 border border-border/50 text-center">
        <div>
          <p className="text-muted-foreground mb-1 text-sm font-medium uppercase tracking-wider">Semester GPA</p>
          <p className="text-6xl font-extrabold text-primary mb-2">
            {gpa.toFixed(2)}
          </p>
          <p className="text-sm text-muted-foreground">
            Total Credits: <span className="font-semibold text-foreground">{totalCredits}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { ReactNode } from "react";
import { ProgressBar } from "@/components/wizard/ProgressBar";

const STEPS = [
  "Start",
  "Personal Information",
  "Parents Information",
  "Address",
  "Emergency Contact",
  "Passport",
  "Upload Documents",
  "Review & Submit",
];

export default function WizardLayout({ children }: { children: ReactNode }) {
  // Extract step from URL (you could also use usePathname)
  const stepIndex = STEPS.findIndex((_, i) => i > 0); // Default to step 2 (Personal)
  const currentStep = 2;

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Student Visa Application</h1>
          <p className="text-slate-600">Complete each section to proceed. Your progress is saved automatically.</p>
        </div>

        {/* Progress bar */}
        <ProgressBar currentStep={currentStep} totalSteps={STEPS.length} steps={STEPS} />

        {/* Content card */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8 mb-8">
          {children}
        </div>

        {/* Auto-save indicator */}
        <div className="text-center text-xs text-slate-500 pb-4">
          <p>Saved automatically • Last saved a moment ago</p>
        </div>
      </div>
    </main>
  );
}

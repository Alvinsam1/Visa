"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { personalInfoSchema, PersonalInfo } from "@/lib/validation/schemas";
import { FormField } from "@/components/wizard/FormField";
import { useWizardState } from "@/lib/hooks/useWizardState";
import { isMinor } from "@/lib/validation/business-rules";
import { useParams } from "next/navigation";

export default function PersonalStep() {
  const params = useParams();
  const appId = params.id as string;
  const router = useRouter();

  const { formData, saveProgress } = useWizardState(appId);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<any>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: formData || {},
  });

  const dateOfBirth = watch("dateOfBirth");
  const isApplicantMinor = dateOfBirth ? isMinor(dateOfBirth) : false;

  const onSubmit = async (data: PersonalInfo) => {
    try {
      // Save to localStorage
      await saveProgress(data, 2);

      // Move to next step
      router.push(`/apply/${appId}/parents`);
    } catch (error) {
      console.error("Failed to save:", error);
      alert("Failed to save. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-6">
        <FormField label="First Name" error={errors.firstName?.message} required>
          <input
            {...register("firstName")}
            type="text"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="John"
          />
        </FormField>

        <FormField label="Last Name" error={errors.lastName?.message} required>
          <input
            {...register("lastName")}
            type="text"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Doe"
          />
        </FormField>
      </div>

      <FormField label="Student ID" error={errors.studentID?.message} required>
        <input
          {...register("studentID")}
          type="text"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="e.g. 202312345"
        />
      </FormField>

      <FormField label="Course / Program" error={errors.course?.message} required>
        <input
          {...register("course")}
          type="text"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="e.g. BSc Computer Science"
        />
      </FormField>

      <div className="grid sm:grid-cols-2 gap-6">
        <FormField label="Gender" error={errors.gender?.message} required>
          <select
            {...register("gender")}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select...</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
        </FormField>

        <FormField label="Marital Status" error={errors.maritalStatus?.message} required>
          <select
            {...register("maritalStatus")}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select...</option>
            <option value="Single">Single</option>
            <option value="Married">Married</option>
            <option value="Other">Other</option>
          </select>
        </FormField>
      </div>

      <FormField label="Date of Birth" error={errors.dateOfBirth?.message} required>
        <input
          {...register("dateOfBirth")}
          type="date"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        {isApplicantMinor && (
          <p className="text-amber-700 bg-amber-50 p-2 rounded mt-2 text-sm">
            ⚠️ You are a minor. You'll need to provide a father's undertaking letter later.
          </p>
        )}
      </FormField>

      <FormField label="Place of Birth" error={errors.placeOfBirth?.message} required>
        <input
          {...register("placeOfBirth")}
          type="text"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="e.g. Karachi"
        />
      </FormField>

      <FormField label="Nationality" error={errors.nationality?.message} required>
        <select
          {...register("nationality")}
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Select...</option>
          <option value="Pakistan">Pakistan</option>
          <option value="Iran">Iran</option>
          <option value="India">India</option>
          <option value="Other">Other</option>
        </select>
      </FormField>

      <FormField label="Previous Nationality (if different)" error={errors.previousNationality?.message}>
        <input
          {...register("previousNationality")}
          type="text"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </FormField>

      <FormField label="Mobile Number" error={errors.mobileNumber?.message} required>
        <input
          {...register("mobileNumber")}
          type="tel"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="+971501234567"
        />
      </FormField>

      <FormField label="Personal Email" error={errors.personalEmail?.message} required>
        <input
          {...register("personalEmail")}
          type="email"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="john@example.com"
        />
      </FormField>

      <FormField label="Current Location" error={errors.currentLocation?.message} required>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="radio"
              {...register("currentLocation")}
              value="Inside UAE"
              className="mr-3"
            />
            <span>Inside UAE</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              {...register("currentLocation")}
              value="Outside UAE"
              className="mr-3"
            />
            <span>Outside UAE</span>
          </label>
        </div>
      </FormField>

      {/* Navigation buttons */}
      <div className="flex gap-4 pt-8 border-t border-slate-200">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex-1 px-6 py-2 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors"
        >
          ← Back
        </button>
        <button
          type="submit"
          className="flex-1 px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          Save & Continue →
        </button>
      </div>
    </form>
  );
}

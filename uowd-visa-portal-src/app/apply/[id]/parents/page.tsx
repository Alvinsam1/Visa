"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { parentsInfoSchema, ParentsInfo } from "@/lib/validation/schemas";
import { FormField } from "@/components/wizard/FormField";
import { useWizardState } from "@/lib/hooks/useWizardState";
import { useParams } from "next/navigation";

export default function ParentsStep() {
  const params = useParams();
  const appId = params.id as string;
  const router = useRouter();

  const { formData, saveProgress } = useWizardState(appId);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ParentsInfo>({
    resolver: zodResolver(parentsInfoSchema),
    defaultValues: formData as ParentsInfo,
  });

  const onSubmit = async (data: ParentsInfo) => {
    try {
      await saveProgress({ ...formData, ...data }, 3);
      router.push(`/apply/${appId}/address`);
    } catch (error) {
      console.error("Failed to save:", error);
      alert("Failed to save. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <h3 className="font-semibold text-slate-900 mb-4">Father's Information</h3>
        <div className="grid sm:grid-cols-2 gap-6">
          <FormField label="Father's First Name" error={errors.fatherFirstName?.message} required>
            <input
              {...register("fatherFirstName")}
              type="text"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </FormField>
          <FormField label="Father's Last Name" error={errors.fatherLastName?.message} required>
            <input
              {...register("fatherLastName")}
              type="text"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </FormField>
        </div>
      </div>

      <div className="pt-6 border-t border-slate-200">
        <h3 className="font-semibold text-slate-900 mb-4">Mother's Information</h3>
        <div className="grid sm:grid-cols-2 gap-6">
          <FormField label="Mother's First Name" error={errors.motherFirstName?.message} required>
            <input
              {...register("motherFirstName")}
              type="text"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </FormField>
          <FormField label="Mother's Last Name" error={errors.motherLastName?.message} required>
            <input
              {...register("motherLastName")}
              type="text"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </FormField>
        </div>
      </div>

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

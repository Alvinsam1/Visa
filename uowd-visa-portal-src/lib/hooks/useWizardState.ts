import { useState, useCallback, useEffect } from "react";
import { Application } from "@/lib/validation/schemas";

const STORAGE_KEY = (appId: string) => `visa-app-${appId}`;

export function useWizardState(appId: string) {
  const [formData, setFormData] = useState<Partial<Application>>({});
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY(appId));
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setFormData(data.formData || {});
        setCurrentStep(data.currentStep || 1);
        setLastSavedAt(data.lastSavedAt ? new Date(data.lastSavedAt) : null);
      } catch (err) {
        console.error("Failed to load form state:", err);
      }
    }
    setIsLoading(false);
  }, [appId]);

  // Save to localStorage (debounced in component)
  const saveProgress = useCallback(
    async (data: Partial<Application>, step: number) => {
      setIsSaving(true);
      try {
        const toSave = {
          formData: data,
          currentStep: step,
          lastSavedAt: new Date().toISOString(),
        };
        localStorage.setItem(STORAGE_KEY(appId), JSON.stringify(toSave));
        setLastSavedAt(new Date());
      } catch (err) {
        console.error("Failed to save form state:", err);
      } finally {
        setIsSaving(false);
      }
    },
    [appId]
  );

  const updateField = useCallback((field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const clearData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY(appId));
    setFormData({});
    setCurrentStep(1);
    setLastSavedAt(null);
  }, [appId]);

  return {
    formData,
    currentStep,
    setCurrentStep,
    updateField,
    saveProgress,
    clearData,
    isLoading,
    isSaving,
    lastSavedAt,
  };
}

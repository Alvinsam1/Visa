"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ApplyStart() {
  const router = useRouter();
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    const startApplication = async () => {
      setIsCreating(true);
      try {
        // Generate a simple application ID
        const appId = `UOWD-VISA-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 100000)).padStart(5, "0")}`;
        
        // Store in localStorage to simulate backend
        const appData = {
          appId,
          createdAt: new Date().toISOString(),
          status: "draft",
        };
        localStorage.setItem(`visa-meta-${appId}`, JSON.stringify(appData));
        
        // Redirect to the wizard
        router.push(`/apply/${appId}/personal`);
      } catch (error) {
        console.error("Failed to start application:", error);
        setIsCreating(false);
      }
    };

    startApplication();
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-slate-600">Starting your application...</p>
      </div>
    </div>
  );
}

export function computeAge(dob: string | Date): number {
  const dobDate = typeof dob === "string" ? new Date(dob) : dob;
  const today = new Date();
  let age = today.getFullYear() - dobDate.getFullYear();
  const monthDiff = today.getMonth() - dobDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dobDate.getDate())) {
    age--;
  }
  return age;
}

export function isMinor(dob: string | Date): boolean {
  return computeAge(dob) < 18;
}

export function getPassportWarning(expiry: string | Date): string | null {
  const expiryDate = typeof expiry === "string" ? new Date(expiry) : expiry;
  const today = new Date();
  const msPerMonth = 30 * 24 * 60 * 60 * 1000;
  const monthsUntilExpiry = (expiryDate.getTime() - today.getTime()) / msPerMonth;

  if (monthsUntilExpiry < 0) {
    return "Passport has expired. You must renew before applying.";
  }
  if (monthsUntilExpiry < 6) {
    return `Passport expires in ${Math.ceil(monthsUntilExpiry)} months. UAE requires 6 months validity — consider renewing before submission.`;
  }
  return null;
}

export interface ConditionalDocConfig {
  type: string;
  label: string;
  required: boolean;
  requiredWhen?: string; // Human-readable reason (e.g. "Nationality = Pakistan")
}

export function getConditionalDocs(applicant: {
  dateOfBirth: string;
  nationality: string;
  currentLocation: string;
}): ConditionalDocConfig[] {
  const docs: ConditionalDocConfig[] = [
    { type: "Passport", label: "Passport Copy", required: true },
    { type: "PassportPhoto", label: "Passport Photo", required: true },
    { type: "OfferLetter", label: "Offer Letter / Admission", required: true },
    { type: "PaymentReceipt", label: "Payment Receipt / Proof of Fees", required: true },
  ];

  // Minor check
  if (isMinor(applicant.dateOfBirth)) {
    docs.push({
      type: "FathersUndertaking",
      label: "Father's Undertaking Letter",
      required: true,
      requiredWhen: "Age < 18",
    });
  }

  // Nationality checks
  if (["Pakistan", "Iran"].includes(applicant.nationality)) {
    docs.push({
      type: "NationalIDFront",
      label: "National ID (Front)",
      required: true,
      requiredWhen: `Nationality = ${applicant.nationality}`,
    });
    docs.push({
      type: "NationalIDBack",
      label: "National ID (Back)",
      required: true,
      requiredWhen: `Nationality = ${applicant.nationality}`,
    });
  }

  // Location check
  if (applicant.currentLocation === "Inside UAE") {
    docs.push({
      type: "UAEVisaCopy",
      label: "Current UAE Visa Copy",
      required: true,
      requiredWhen: "Currently in UAE",
    });
  }

  return docs;
}

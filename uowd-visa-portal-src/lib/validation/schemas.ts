import { z } from "zod";

// Step 2: Personal Information
export const personalInfoSchema = z.object({
  firstName: z.string().min(1, "First name required"),
  lastName: z.string().min(1, "Last name required"),
  studentID: z.string().min(1, "Student ID required"),
  course: z.string().min(1, "Course required"),
  gender: z.string().min(1, "Gender required"),
  maritalStatus: z.string().min(1, "Marital status required"),
  mobileNumber: z.string().min(7, "Valid phone number required"),
  personalEmail: z.string().email("Valid email required"),
  dateOfBirth: z.string().min(1, "Date of birth required"),
  placeOfBirth: z.string().min(1, "Place of birth required"),
  nationality: z.string().min(1, "Nationality required"),
  previousNationality: z.string().optional(),
  religion: z.string().optional(),
  languagesSpoken: z.array(z.string()).optional(),
  currentLocation: z.string().min(1, "Location required"),
});

// Step 3: Parents Information
export const parentsInfoSchema = z.object({
  fatherFirstName: z.string().min(1, "Father's first name required"),
  fatherLastName: z.string().min(1, "Father's last name required"),
  motherFirstName: z.string().min(1, "Mother's first name required"),
  motherLastName: z.string().min(1, "Mother's last name required"),
});

// Step 4: Address Information
export const addressSchema = z.object({
  uaeAddressFull: z.string().min(1, "UAE address required"),
  uaeCity: z.string().min(1, "City required"),
  uaeState: z.string().optional(),
  uaePostal: z.string().optional(),
  uaeCountry: z.string().default("United Arab Emirates"),
  homeCountryAddressFull: z.string().min(1, "Home address required"),
  homeCountryCity: z.string().min(1, "City required"),
  homeCountryState: z.string().optional(),
  homeCountryPostal: z.string().optional(),
  homeCountryCountry: z.string().min(1, "Country required"),
});

// Step 5: Emergency Contact
export const emergencyContactSchema = z.object({
  emergencyContactFirstName: z.string().min(1, "First name required"),
  emergencyContactLastName: z.string().min(1, "Last name required"),
  emergencyContactRelationship: z.string().min(1, "Relationship required"),
  emergencyContactEmail: z.string().email("Valid email required"),
  emergencyContactMobile: z.string().min(7, "Valid phone number required"),
});

// Step 6: Passport Information
export const passportSchema = z.object({
  passportNumber: z.string().min(6, "Valid passport number required"),
  passportPlaceOfIssue: z.string().min(1, "Place of issue required"),
  passportDateOfIssue: z.string().min(1, "Date of issue required"),
  passportDateOfExpiry: z.string().min(1, "Expiry date required"),
}).refine(
  (data) => {
    if (!data.passportDateOfExpiry) return true;
    const expiry = new Date(data.passportDateOfExpiry);
    return expiry > new Date();
  },
  { message: "Passport must not be expired", path: ["passportDateOfExpiry"] }
);

// Step 7: Documents (file uploads)
export const documentsSchema = z.object({
  documents: z.array(
    z.object({
      type: z.string(),
      file: z.instanceof(File).optional(),
      required: z.boolean(),
    })
  ),
});

// Combined schema for review step
export const applicationSchema = personalInfoSchema
  .merge(parentsInfoSchema)
  .merge(addressSchema)
  .merge(emergencyContactSchema)
  .merge(passportSchema);

export type PersonalInfo = z.infer<typeof personalInfoSchema>;
export type ParentsInfo = z.infer<typeof parentsInfoSchema>;
export type Address = z.infer<typeof addressSchema>;
export type EmergencyContact = z.infer<typeof emergencyContactSchema>;
export type Passport = z.infer<typeof passportSchema>;
export type Application = z.infer<typeof applicationSchema>;

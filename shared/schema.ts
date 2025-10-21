import { z } from "zod";

// Base schema fields
const baseClaimFields = {
  name: z.string().min(2, "Name must be at least 2 characters"),
  employeeId: z.string().min(1, "Employee ID is required"),
  department: z.string().min(1, "Department is required"),
  email: z.string().email("Invalid email address"),
  travelPurpose: z.string().min(3, "Please provide a travel purpose"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  fromLocation: z.string().min(2, "From location is required"),
  toLocation: z.string().min(2, "To location is required"),
  claimedAmount: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
    message: "Amount must be a positive number"
  }),
  bankAccountNumber: z.string().min(5, "Valid bank account number is required"),
  bankIfscCode: z.string().regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Invalid IFSC code format"),
  bankName: z.string().min(2, "Bank name is required"),
};

// Travel Claim Form Schema (without action field - used for form validation)
export const travelClaimFormSchema = z.object(baseClaimFields).refine((data) => {
  const start = new Date(data.startDate);
  const end = new Date(data.endDate);
  return end >= start;
}, {
  message: "End date must be on or after start date",
  path: ["endDate"],
});

// Full schema with action field (used for API submission)
export const travelClaimSchema = z.object({
  action: z.literal("submitClaim"),
  ...baseClaimFields,
}).refine((data) => {
  const start = new Date(data.startDate);
  const end = new Date(data.endDate);
  return end >= start;
}, {
  message: "End date must be on or after start date",
  path: ["endDate"],
});

export type TravelClaimFormData = z.infer<typeof travelClaimFormSchema>;
export type TravelClaim = z.infer<typeof travelClaimSchema>;

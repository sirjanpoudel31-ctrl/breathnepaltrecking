import { z } from "zod";

export const inquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name must be under 120 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  whatsappNumber: z
    .string()
    .trim()
    .min(6, "Please provide a WhatsApp number with country code.")
    .max(30, "WhatsApp number is too long."),
  country: z
    .string()
    .trim()
    .min(2, "Please enter your country of residence.")
    .max(80, "Country name is too long."),
  selectedPackage: z
    .string()
    .trim()
    .min(2, "Please select a trekking package or inquiry topic."),
  preferredDate: z
    .string()
    .trim()
    .min(4, "Please choose your preferred travel date."),
  numberOfTravellers: z.coerce
    .number({ invalid_type_error: "Please enter a valid number of travellers." })
    .int("Number of travellers must be a whole number.")
    .min(1, "At least 1 traveller is required.")
    .max(40, "For groups over 40, please contact us directly via WhatsApp."),
  trekkingExperience: z.enum(
    ["First-Time Trekker", "Moderate Hiker", "Experienced Alpine Trekker", "Family / Leisure"],
    {
      errorMap: () => ({ message: "Please select your trekking experience level." }),
    }
  ),
  additionalMessage: z
    .string()
    .trim()
    .min(10, "Please share a few details about your goals or questions (at least 10 characters).")
    .max(2000, "Message must be under 2,000 characters."),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

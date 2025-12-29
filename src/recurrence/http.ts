import * as z from "zod";
import { MoneySchema } from "../common";
import { Enums } from "../common/enums";

export const UserUpdateSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  phone: z.string(),
  gender: Enums.Gender,
  birthDate: z.date(),
  documentType: Enums.DocumentType,
  documentValue: z.string(),
  // TODO: move to address table
  country: Enums.Country,
  city: z.string(),
  province: z.string(),
  district: z.string(),
  zipCode: z.string(),
  line1: z.string(),
  line2: z.string(),
});

/**
 * Get recurrent payment
 */
export const GetRecurrenceRequestSchema = z.object({
  userId: z.coerce.number().optional(),
  influencerId: z.coerce.string().optional(),
});

export const GetRecurrenceResponseSchema = z.object({
  plan: z.object({
    name: z.string(),
    frequency: z.number(),
    amount: MoneySchema,
    currency: Enums.Currency,
  }),
  type: Enums.RecurrenceType,
  status: Enums.RecurrenceStatus,
  startDate: z.date(),
  updatedAt: z.date(),
  renewalDate: z.date(),
  createdAt: z.date(),
  endDate: z.date().optional(),
});

export type GetRecurrenceRequest = z.infer<typeof GetRecurrenceRequestSchema>;
export type GetRecurrenceResponse = z.infer<typeof GetRecurrenceResponseSchema>;

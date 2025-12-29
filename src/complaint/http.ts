import * as z from "zod";
import { Enums } from "../common";

export const ComplaintSchema = z.object({
  id: z.number(),
  influencerId: z.string(),
  firstName: z.string().max(16),
  lastName: z.string().max(16),
  email: z.string().email(),
  phone: z.string(),
  documentType: z.string(),
  documentValue: z.string(),
  ageCategory: Enums.AgeCategory,
  type: Enums.ComplaintType,
  status: Enums.SupportStatus.optional(),
  subject: z.string(),
  description: z.string(),
  country: z.string().optional(),
  region: z.string().optional(),
  city: z.string().optional(),
  district: z.string().optional(),
  address: z.string().optional(),
  purchaseId: z.string().optional(),
  purchaseAmount: z.string().optional(),
  purchaseCurrency: z.string().optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});
export type Complaint = z.infer<typeof ComplaintSchema>;

// POST /complaint/create
export const CreateComplaintRequestSchema = ComplaintSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  reCaptchaToken: z.string().optional(),
});

export type CreateComplaintRequest = z.infer<
  typeof CreateComplaintRequestSchema
>;

export const CreateComplaintResponseSchema = z.object({
  message: z.string().optional(),
  complaint: ComplaintSchema,
});
export type CreateComplaintResponse = z.infer<
  typeof CreateComplaintResponseSchema
>;

// GET /complaint/list
export const ListComplaintsRequestSchema = z.object({
  status: Enums.SupportStatus.optional(),
  type: Enums.ComplaintType.optional(),
  limit: z.number().optional(),
});
export type ListComplaintsRequest = z.infer<typeof ListComplaintsRequestSchema>;

export const ListComplaintsResponseSchema = z.object({
  message: z.string().optional(),
  limit: z.string().optional(),
  complaints: ComplaintSchema.array(),
});

export type ListComplaintsResponse = z.infer<
  typeof ListComplaintsResponseSchema
>;

// PUT /complaint/update
export const UpdateComplaintRequestSchema = z.object({
  status: Enums.SupportStatus,
  id: z.number(),
});
export type UpdateComplaintRequest = z.infer<
  typeof UpdateComplaintRequestSchema
>;

export const UpdateComplaintResponseSchema = z.object({
  message: z.string().optional(),
  complaint: ComplaintSchema,
});
export type UpdateComplaintResponse = z.infer<
  typeof UpdateComplaintResponseSchema
>;

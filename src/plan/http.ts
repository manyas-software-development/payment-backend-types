import * as z from "zod";
import { Enums, MoneySchema } from "../common";

export const PlanSchema = z.object({
  id: z.number(),
  influencerId: z.string(),
  name: z.string(),
  active: z.boolean().default(true),
  productId: z.number(),
  frequency: z.number(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const PublicPlanRequestSchema = z.object({
  id: z.coerce.number(),
  influencerId: z.string(),
});

export type PublicPlanRequest = z.infer<typeof PublicPlanRequestSchema>;

export const PublicPlanResponseSchema = z.object({
  id: z.number(),
  influencerId: z.string(),
  name: z.string(),
  active: z.boolean().default(true),
  amount: MoneySchema,
  currency: Enums.Currency,
  frequency: z.number(),
});

export type PublicPlanResponse = z.infer<typeof PublicPlanResponseSchema>;

// POST /
export const CreatePlanRequestSchema = PlanSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const CreatePlanResponseSchema = PlanSchema.pick({
  id: true,
});

export type CreatePlanRequest = z.infer<typeof CreatePlanRequestSchema>;
export type CreatePlanResponse = z.infer<typeof CreatePlanResponseSchema>;

// PUT /
export const UpdatePlanRequestSchema = PlanSchema.partial({
  name: true,
  active: true,
  frequency: true,
}).omit({
  createdAt: true,
  updatedAt: true,
});

export const UpdatePlanResponseSchema = PlanSchema.pick({
  id: true,
});

export type UpdatePlanRequest = z.infer<typeof UpdatePlanRequestSchema>;
export type UpdatePlanResponse = z.infer<typeof UpdatePlanResponseSchema>;

// GET query params ?id
export const GetPlanRequestSchema = z.object({
  id: z.coerce.number(),
  influencerId: z.coerce.string().optional(),
});

export const GetPlanResponseSchema = PlanSchema.extend({
  amount: MoneySchema,
  currency: Enums.Currency,
});

export type GetPlanRequest = z.infer<typeof GetPlanRequestSchema>;
export type GetPlanResponse = z.infer<typeof GetPlanResponseSchema>;

// GET /list-plans
export const ListPlansRequestSchema = z.object({
  influencerId: z.coerce.string(),
});

export const ListPlansResponseSchema = z.array(PlanSchema);

export type ListPlansRequest = z.infer<typeof ListPlansRequestSchema>;
export type ListPlansResponse = z.infer<typeof ListPlansResponseSchema>;

// DELETE query params ?id
export const DeletePlanRequestSchema = PlanSchema.pick({
  id: true,
});

export const DeletePlanResponseSchema = z.boolean();

export type DleletePlanRequest = z.infer<typeof DeletePlanRequestSchema>;
export type DeletePlanResponse = z.infer<typeof DeletePlanResponseSchema>;

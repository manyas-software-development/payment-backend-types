import * as z from "zod";

export const ListCancellationsRequestSchema = z.object({
  userId: z.coerce.number(),
});

export const ListCancellationsResponseSchema = z.object({
  id: z.number(),
  userId: z.coerce.number(),
  recurrenceId: z.coerce.number(),
  reason: z.string(),
  suggestion: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type ListCancellationsRequest = z.infer<
  typeof ListCancellationsRequestSchema
>;
export type ListCancellationsResponse = z.infer<
  typeof ListCancellationsResponseSchema
>;

export const CreateCancellationRequestSchema = z.object({
  userId: z.coerce.number(),
  reason: z.string(),
  suggestion: z.string().optional(),
});

export type CreateCancellationRequest = z.infer<
  typeof CreateCancellationRequestSchema
>;

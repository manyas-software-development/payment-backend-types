import * as z from "zod";

/**
 * Cancel recurrence
 */
export const CancelRecurrenceRequestSchema = z
  .object({
    userId: z.coerce.number(),
    influencerId: z.string(),
  })
  .partial();

export type CancelRecurrenceRequest = z.infer<
  typeof CancelRecurrenceRequestSchema
>;

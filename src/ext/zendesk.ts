import * as z from "zod";

export const CreateOrUpdateCustomerRequestSchema = z.object({
  user: z.object({
    name: z.string(),
    email: z.string(),
    skip_verify_email: z.boolean(),
    alias: z.string(),
    phone: z.string(),
    role: z.string(),
    user_fields: z.object({
      subscription_period: z.string().optional(),
      last_time_paid: z.date().optional(),
      date_end: z.date().optional(),
    }),
  }),
});

export type CreateOrUpdateCustomerRequest = z.infer<
  typeof CreateOrUpdateCustomerRequestSchema
>;

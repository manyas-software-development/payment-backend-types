import * as z from "zod";
import { Enums } from "../common";
import { ChargeSource } from "../payment-provider-event";
import { UserUpdateSchema } from "../recurrence";

/**
 * Execute payment
 */
export const ExecutePaymentRequestSchema = z.object({
  source: ChargeSource,
  variant: Enums.RecurrenceVariant,
  entityId: z.number(),
  entity: z.enum(["RECURRENCE"]),
  quantity: z.number().optional(),
  invoiceDestination: Enums.InvoiceDestination,
  userUpdate: UserUpdateSchema.partial().optional(),
});
export const ExecutePaymentResponseSchema = z.object({
  publicTransactionId: z.string(),
});

export type ExecutePaymentRequest = z.infer<typeof ExecutePaymentRequestSchema>;
export type ExecutePaymentResponse = z.infer<
  typeof ExecutePaymentResponseSchema
>;

import * as z from "zod";
import { Enums, MoneySchema } from "../common";
import { UserUpdateSchema } from "../recurrence";

export const RecurrenceCreationChargeVariantSchema = z.object({
  variant: z.literal(Enums.RecurrenceVariant.Enum.RECURRENCE_CREATION),
  transactionId: z.number(),
  planId: z.number(),
});
export type RecurrenceCreationChargeVariant = z.infer<
  typeof RecurrenceCreationChargeVariantSchema
>;

export const RecurrenceRenewalChargeVariantSchema = z.object({
  variant: z.literal(Enums.RecurrenceVariant.Enum.RECURRENCE_RENEWAL),
  recurrenceId: z.number(),
  planId: z.number(),
});
export type RecurrenceRenewalChargeVariant = z.infer<
  typeof RecurrenceRenewalChargeVariantSchema
>;

export const RecurrenceExtensionChargeVariantSchema = z.object({
  variant: z.literal(Enums.RecurrenceVariant.Enum.RECURRENCE_EXTENSION),
  transactionId: z.number(),
  recurrenceId: z.number().optional(),
  planId: z.number(),
});
export type RecurrenceExtensionChargeVariant = z.infer<
  typeof RecurrenceExtensionChargeVariantSchema
>;

export const ChargeVariantSchema = z.union([
  RecurrenceCreationChargeVariantSchema,
  RecurrenceRenewalChargeVariantSchema,
  RecurrenceExtensionChargeVariantSchema,
]);

export type ChargeVariant = z.infer<typeof ChargeVariantSchema>;

const YapeCharge = z.union([
  z.object({
    provider: z.literal("CULQI"),
    token: z.string(),
  }),
  z.object({
    provider: z.literal("PAYU"),
    phone: z.string(),
    otp: z.string(),
  }),
]);

export const ChargeSource = z.union([
  z.object({
    source: z.literal("CARD"),
    cardId: z.number().optional(),
    cvv: z.string().optional(),
  }),
  z
    .object({
      source: z.literal("YAPE"),
    })
    .and(YapeCharge),
]);

export const ChargeRequestSchema = z.object({
  userId: z.number(),
  productId: z.number(),
  // This is the exact amount including cents. $123.45 is "123.45"
  amount: MoneySchema,
  currency: Enums.Currency,
  // Optional user info update after successful checkout
  userUpdate: UserUpdateSchema.partial().optional(),
  invoiceDestination: Enums.InvoiceDestination,
  // variable fields
  variant: ChargeVariantSchema,
  // source details
  source: ChargeSource,
});

export type ChargeRequest = z.infer<typeof ChargeRequestSchema>;

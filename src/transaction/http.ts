import * as z from "zod";
import { MoneySchema } from "../common";
import { Enums } from "../common/enums";

/**
 * Get transaction
 */
export const PublicTransactionSchema = z.object({
  id: z.number(),
  publicId: z.string().uuid(),
  type: Enums.TransactionType,
  state: Enums.TransactionState,
  amount: MoneySchema,
  currency: Enums.Currency,
  createdAt: z.date(),
  // Data from user table
  user: z
    .object({
      email: z.string().email(),
      firstName: z.string(),
      lastName: z.string(),
      documentType: Enums.DocumentType.optional(),
      documentValue: z.string().optional(),
      phone: z.string().optional(),
      gender: Enums.Gender.optional(),
      country: Enums.Country.optional(),
      city: z.string().optional(),
      province: z.string().optional(),
      district: z.string().optional(),
      zipCode: z.string().optional(),
      line1: z.string().optional(),
    })
    .optional(),
});

export const GetTransactionRequestSchema = z.object({
  id: z.coerce.number(),
});
export const GetTransactionResponseSchema = PublicTransactionSchema;

export type GetTransactionRequest = z.infer<typeof GetTransactionRequestSchema>;
export type GetTransactionResponse = z.infer<
  typeof GetTransactionResponseSchema
>;

export const PublicGetTransactionRequestSchema = z.object({
  publicId: z.string(),
});

export type PublicGetTransactionRequest = z.infer<
  typeof PublicGetTransactionRequestSchema
>;

export const PublicGetTransactionResponseSchema = z.object({
  id: z.number(),
  publicId: z.string(),
  type: Enums.TransactionType,
  state: Enums.TransactionState,
  amount: MoneySchema,
  currency: Enums.Currency,
  paymentExternalId: z.string().optional(),
  paymentResponseMessage: z.string().optional(),
  createdAt: z.date(),
  THREEDS_AUTH_REDIRECT_URL: z.string().optional(),
});

export type PublicGetTransactionResponse = z.infer<
  typeof PublicGetTransactionResponseSchema
>;

/**
 * List transactions
 */
export const ListTransactionsRequestSchema = z
  .object({
    detailed: z.coerce.boolean().default(false),
    influencerId: z.string(),
    userId: z.coerce.number(),
    type: Enums.TransactionType,
    state: Enums.TransactionState,
    startDate: z.coerce.date(),
    endDate: z.coerce.date(),
    limit: z.coerce.number(),
    offset: z.coerce.number(),
  })
  .partial();

export const ListTransactionsResponseSchema = z.object({
  items: z.array(PublicTransactionSchema),
});

export type ListTransactionsRequest = z.infer<
  typeof ListTransactionsRequestSchema
>;
export type ListTransactionsResponse = z.infer<
  typeof ListTransactionsResponseSchema
>;

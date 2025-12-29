import * as z from "zod";

/**
 * Create invoice
 */
export const CreateInvoiceRequestSchema = z.object({
  transactionId: z.number(),
});
export const CreateInvoiceResponseSchema = z.object({
  invoiceId: z.number(),
  link: z.string(),
  number: z.number(),
  serie: z.string(),
});

export type CreateInvoiceRequest = z.infer<typeof CreateInvoiceRequestSchema>;
export type CreateInvoiceResponse = z.infer<typeof CreateInvoiceResponseSchema>;

/**
 * Send invoice
 */
export const SendInvoiceRequestSchema = z.object({
  transactionId: z.number(),
});
export type SendInvoiceRequest = z.infer<typeof SendInvoiceRequestSchema>;

/**
 * Get invoice
 */
export const GetInvoiceRequestSchema = z.object({
  transactionId: z.coerce.number(),
});
export const GetInvoiceResponseSchema = z.object({
  id: z.number(),
  transactionId: z.number(),
  link: z.string(),
});

export type GetInvoiceRequest = z.infer<typeof GetInvoiceRequestSchema>;
export type GetInvoiceResponse = z.infer<typeof GetInvoiceResponseSchema>;

import * as z from "zod";
import { Enums } from "../common";

export const CreateInvoiceRequestSchema = z.object({
  transactionId: z.number(),
  attempt: z.number(),
  invoiceDestination: Enums.InvoiceDestination,
});

export type CreateInvoiceRequest = z.infer<typeof CreateInvoiceRequestSchema>;

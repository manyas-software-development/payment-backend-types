import * as z from "zod";
import { Enums } from "../common";

export const GetPaymentProviderEventRequestSchema = z.object({
  transactionId: z.coerce.number(),
});
export const GetPaymentProviderEventResponseSchema = z.object({
  id: z.number(),
  state: Enums.PaymentProviderEventState,
  provider: Enums.PaymentProvider.optional(),
  type: Enums.PaymentProviderEventType.optional(),
  message: z.string().optional(),
  createdAt: z.date(),
});

export type GetPaymentProviderEventRequest = z.infer<
  typeof GetPaymentProviderEventRequestSchema
>;
export type GetPaymentProviderEventResponse = z.infer<
  typeof GetPaymentProviderEventResponseSchema
>;

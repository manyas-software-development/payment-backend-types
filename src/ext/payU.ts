import * as z from "zod";
import { Enums } from "../common/enums";

export const CreateTokenRequestSchema = z.object({
  language: z.literal("es"),
  command: z.literal("CREATE_TOKEN"),
  merchant: z
    .object({
      apiLogin: z.string(),
      apiKey: z.string(),
    })
    .optional(),
  creditCardToken: z.object({
    payerId: z.string(),
    name: z.string(),
    identificationNumber: z.string(),
    paymentMethod: Enums.PaymentMethod,
    number: z.string().regex(/^\d{13,19}$/, "Invalid card number."),
    expirationDate: z
      .string()
      .regex(/^\d{4}\/\d{2}$/, "Format must be YYYY/MM"),
  }),
});

export const CreateTokenResponseSchema = z.object({
  code: z.literal("SUCCESS"),
  error: z.null(),
  creditCardToken: z.object({
    creditCardTokenId: z.string(),
    name: z.string(),
    payerId: z.string(),
    identificationNumber: z.string(),
    paymentMethod: z.string(),
    number: z.null(),
    expirationDate: z.null(),
    creationDate: z.null(),
    maskedNumber: z.string(),
    errorDescription: z.null(),
  }),
});

const addressSchema = z.object({
  street1: z.string(),
  street2: z.string().optional(),
  city: z.string(),
  state: z.string(),
  country: z.string().length(2),
  postalCode: z.string(),
  phone: z.string(),
});

const buyerSchema = z.object({
  merchantBuyerId: z.string().optional(),
  fullName: z.string(),
  emailAddress: z.string().email(),
  contactPhone: z.string(),
  dniNumber: z.string(),
  shippingAddress: addressSchema,
});

const payerSchema = z.object({
  merchantPayerId: z.string().optional(),
  fullName: z.string(),
  emailAddress: z.string().email(),
  contactPhone: z.string(),
  dniNumber: z.string(),
  billingAddress: addressSchema,
});

export const CreditCardSchema = z.object({
  number: z
    .string()
    .regex(/^\d{13,19}$/)
    .optional(),
  securityCode: z
    .string()
    .regex(/^\d{3,4}$/)
    .optional(),
  expirationDate: z
    .string()
    .regex(/^\d{4}\/\d{2}$/, "Expected format: YYYY/MM")
    .optional(),
  name: z.string().optional(),
  paymentMethod: z.string().optional(),
  identificationNumber: z.string().optional(),
  processWithoutCvv2: z.boolean().optional(),
});

const creditCardTokenIdSchema = z.string().optional();

const additionalValuesSchema = z.object({
  TX_VALUE: z.object({
    value: z.number(),
    currency: z.string().length(3),
  }),
  TX_TAX: z
    .object({
      value: z.number(),
      currency: z.string().length(3),
    })
    .optional(),
  TX_TAX_RETURN_BASE: z
    .object({
      value: z.number(),
      currency: z.string().length(3),
    })
    .optional(),
});

const OrderSchema = z.object({
  accountId: z.string(),
  referenceCode: z.string(),
  description: z.string(),
  language: z.literal("es"),
  signature: z.string(),
  notifyUrl: z.string().url().optional(),
  additionalValues: additionalValuesSchema,
  buyer: buyerSchema,
  shippingAddress: addressSchema.optional(),
});

const transactionSchema = z.object({
  order: OrderSchema.optional(),
  payer: payerSchema.optional(),
  creditCard: CreditCardSchema.optional(),
  creditCardTokenId: creditCardTokenIdSchema.optional(),
  extraParameters: z
    .object({
      INSTALLMENTS_NUMBER: z.number().optional(),
      OTP: z.string().optional(),
      RESPONSE_URL: z.string().url().optional(),
    })
    .optional(),
  type: z.enum(["AUTHORIZATION", "CAPTURE", "AUTHORIZATION_AND_CAPTURE"]),
  paymentMethod: z.string().optional(),
  paymentCountry: z.string().length(2).optional(),
  deviceSessionId: z.string().optional(),
  ipAddress: z.string().optional(),
  cookie: z.string().optional(),
  userAgent: z.string().optional(),
  req3DSAuthentication: z.boolean().optional(),
});

export const TransactionRequestSchema = z.object({
  language: z.literal("es"),
  command: z.literal("SUBMIT_TRANSACTION"),
  merchant: z
    .object({
      apiKey: z.string(),
      apiLogin: z.string(),
    })
    .optional(),
  transaction: transactionSchema,
  test: z.boolean(),
});

export const TransactionResponseSchema = z.object({
  code: z.literal("SUCCESS"),
  error: z.null(),
  transactionResponse: z.object({
    orderId: z.number(),
    transactionId: z.string().uuid(),
    state: z.string(), // could narrow this to enum ["APPROVED", "REJECTED", "DECLINED", "PENDING", etc.]
    paymentNetworkResponseCode: z.string().nullable(),
    paymentNetworkResponseErrorMessage: z.string().nullable(),
    trazabilityCode: z.string().nullable(),
    authorizationCode: z.string().nullable(),
    pendingReason: z.string().nullable(),
    responseCode: z.string(), // could narrow if you want, e.g., z.enum(["APPROVED", "REJECTED", "INACTIVE_PAYMENT_PROVIDER", ...])
    errorCode: z.string().nullable(),
    responseMessage: z.string().nullable(),
    transactionDate: z.string().nullable(), // nullable date string or null
    transactionTime: z.string().nullable(),
    operationDate: z.number(), // timestamp in milliseconds
    referenceQuestionnaire: z.unknown().nullable(),
    extraParameters: z
      .object({
        BANK_REFERENCED_CODE: z.string(),
        THREEDS_AUTH_REDIRECT_URL: z.string().optional(),
      })
      .nullable()
      .optional(),
    additionalInfo: z.unknown().nullable(),
  }),
});

/**
 * Errors
 */
export const ErrorResponseSchema = z.object({
  code: z.literal("ERROR"),
  error: z.string().optional().nullable(),
  transactionResponse: z.string().optional().nullable(),
});

export const ExternalPayloadSchema = z.object({
  code: z.string(),
  error: z.string().optional(),
  transactionResponse: z.object({
    orderId: z.number(),
    transactionId: z.string(),
    state: z.string(),
    responseCode: z.string(),
    extraParameters: z
      .object({
        BANK_REFERENCED_CODE: z.string().optional(),
        THREEDS_AUTH_REDIRECT_URL: z.string().optional(),
      })
      .optional(),
  }),
});

export type Order = z.infer<typeof OrderSchema>;
export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;
export type CreditCard = z.infer<typeof CreditCardSchema>;
export type CreateTokenRequest = z.infer<typeof CreateTokenRequestSchema>;
export type CreateTokenResponse = z.infer<typeof CreateTokenResponseSchema>;
export type TransactionRequest = z.infer<typeof TransactionRequestSchema>;
export type TransactionResponse = z.infer<typeof TransactionResponseSchema>;
export type ExternalPayloadSchema = z.infer<typeof ExternalPayloadSchema>;

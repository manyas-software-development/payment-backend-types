import * as z from "zod";
import { CountryAlpha2Enum } from "../common";

// Types created from https://apidocs.culqi.com

/**
 * Source token
 */
export const SourceTokenSchema = z.object({
  object: z.literal("token"),
  id: z.string(),
  type: z.literal("card"),
  creation_date: z.number(),
  email: z.string(),
  card_number: z.string(),
  last_four: z.string(),
  active: z.boolean(),
  iin: z.object({
    object: z.string(),
    bin: z.string(),
    card_brand: z.string(),
    card_type: z.string(),
    card_category: z.string().optional(),
    issuer: z.object({
      name: z.string(),
      country: z.string(),
      country_code: CountryAlpha2Enum,
      website: z.string().optional(),
      phone_number: z.string().optional(),
    }),
    installments_allowed: z.array(z.number()),
  }),
  client: z.object({
    ip: z.string(),
    ip_country: z.string(),
    ip_country_code: CountryAlpha2Enum,
    browser: z.string(),
    device_fingerprint: z.string().optional(),
    device_type: z.string(),
  }),
  metadata: z.record(z.unknown()),
});

/**
 * 3DS authentication
 */
export const threeDSAuthentication = z.object({
  xid: z.string(),
  cavv: z.string(),
  directoryServerTransactionId: z.string(),
  eci: z.string(),
  protocolVersion: z.string(),
});

export const threeDSResponseSchema = z.object({
  user_message: z.string(),
  action_code: z.string(),
});

export type threeDSResponse = z.infer<typeof threeDSResponseSchema>;

/**
 * Create customer
 */
export const CreateCustomerRequestSchema = z.object({
  first_name: z.string().min(2).max(50),
  last_name: z.string().min(2).max(50),
  email: z.string().email(),
  address: z.string().min(5).max(100),
  address_city: z.string().min(2).max(30),
  phone_number: z.string().min(5).max(15),
  country_code: CountryAlpha2Enum,
  metadata: z.record(z.unknown()),
});

export const CreateCustomerResponseSchema = z.object({
  object: z.literal("customer"),
  id: z.string(),
  creation_date: z.number(),
  email: z.string(),
  antifraud_details: z.object({
    country_code: CountryAlpha2Enum,
    first_name: z.string(),
    last_name: z.string(),
    address_city: z.string(),
    address: z.string(),
    phone: z.string(),
    object: z.literal("client"),
  }),
  metadata: z.record(z.unknown()),
});

export type CreateCustomerRequest = z.infer<typeof CreateCustomerRequestSchema>;
export type CreateCustomerResponse = z.infer<
  typeof CreateCustomerResponseSchema
>;

/**
 * Update customer
 */
export const UpdateCustomerRequestSchema = z.object({
  first_name: z.string().min(2).max(50),
  last_name: z.string().min(2).max(50),
  address: z.string().min(5).max(100),
  address_city: z.string().min(2).max(30),
  phone_number: z.string().min(5).max(15),
  country_code: CountryAlpha2Enum,
  metadata: z.record(z.unknown()),
});

export const UpdateCustomerResponseSchema = CreateCustomerResponseSchema;

export type UpdateCustomerRequest = z.infer<typeof UpdateCustomerRequestSchema>;
export type UpdateCustomerResponse = z.infer<
  typeof UpdateCustomerResponseSchema
>;

/**
 * Create card
 */
export const CreateCardRequestSchema = z.object({
  customer_id: z.string(),
  token_id: z.string(),
  validate: z.boolean(),
  metadata: z.record(z.unknown()),
  authentication_3DS: threeDSAuthentication.optional(),
});

export const CreateCardResponseSchema = z.object({
  object: z.literal("card"),
  id: z.string(),
  active: z.boolean(),
  creation_date: z.number(),
  customer_id: z.string(),
  source: SourceTokenSchema,
  metadata: z.record(z.unknown()),
});
export const CreateCardReviewResponseSchema = z.object({
  user_message: z.string(),
  action_code: z.literal("REVIEW"),
});

export type CreateCardRequest = z.infer<typeof CreateCardRequestSchema>;
export type CreateCardResponse = z.infer<typeof CreateCardResponseSchema>;
export type CreateCardReviewResponse = z.infer<
  typeof CreateCardReviewResponseSchema
>;

/**
 * Delete card
 */
export const DeleteCardResponseSchema = z.object({
  id: z.string(),
  deleted: z.boolean(),
  merchant_message: z.string(),
});

export type DeleteCardResponse = z.infer<typeof DeleteCardResponseSchema>;

/**
 * Create charge
 */
export const CreateChargeRequestSchema = z.object({
  amount: z.number(),
  currency_code: z.string(),
  email: z.string(),
  source_id: z.string(),
  capture: z.boolean(),
  antifraud_details: z.object({
    address: z.string(),
    address_city: z.string(),
    country_code: z.string(),
    first_name: z.string(),
    last_name: z.string(),
    phone_number: z.string(),
  }),
  metadata: z.record(z.unknown()),
  authentication_3DS: threeDSAuthentication.optional(),
});

export const CreateChargeResponseSchema = z.object({
  object: z.literal("charge"),
  id: z.string(),
  creation_date: z.number(),
  amount: z.number(),
  amount_refunded: z.number(),
  current_amount: z.number(),
  installments: z.number(),
  installments_amount: z.number(),
  currency_code: z.string(),
  email: z.string(),
  description: z.string(),
  source: SourceTokenSchema,
  outcome: z.object({
    type: z.string(),
    code: z.string(),
    merchant_message: z.string(),
    user_message: z.string(),
  }),
  fraud_score: z.number(),
  antifraud_details: z.object({
    first_name: z.string().optional(),
    last_name: z.string().optional(),
    address: z.string().optional(),
    address_city: z.string().optional(),
    country_code: z.string().optional(),
    phone: z.string().optional(),
    object: z.string().optional(),
  }),
  dispute: z.boolean(),
  capture: z.boolean(),
  capture_date: z.number(),
  reference_code: z.string(),
  authorization_code: z.string(),
  duplicated: z.boolean(),
  metadata: z.object({
    documentNumber: z.string(),
  }),
  total_fee: z.number(),
  fee_details: z.object({
    fixed_fee: z.record(z.unknown()),
    variable_fee: z.object({
      currency_code: z.string(),
      commision: z.number(),
      total: z.number(),
    }),
  }),
  total_fee_taxes: z.number(),
  transfer_amount: z.number(),
  paid: z.boolean(),
  statement_descriptor: z.string(),
  transfer_id: z.string().optional(),
});

export type CreateChargeRequest = z.infer<typeof CreateChargeRequestSchema>;
export type CreateChargeResponse = z.infer<typeof CreateChargeResponseSchema>;

/**
 * Errors
 */
export const ErrorResponseSchema = z.object({
  object: z.literal("error"),
  type: z.string(),
  merchant_message: z.string(),
  charge_id: z.string().optional(),
  code: z.string().optional(),
  decline_code: z.string().optional(),
  user_message: z.string().optional(),
  param: z.string().optional(),
});

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;

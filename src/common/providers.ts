import * as z from "zod";
import { Enums } from "./enums";

export const ProviderConfigurationSchema = z
  .object({
    name: z.string(),
    apiKey: z.string(),
    apiLogin: z.string().optional(),
    merchantId: z.string().optional(),
    twoAccountSid: z.string().optional(),
    twoAuthToken: z.string().optional(),
    twoFromNumber: z.string().optional(),
    twoMessagingServiceSid: z.string().optional(),
    testEnvironment: z.string().default("false").optional(),
  })
  .and(z.record(z.string()));

export const ProvidersConfigurationSchema = z.record(
  Enums.Provider,
  ProviderConfigurationSchema,
);

export type ProviderConfiguration = z.infer<typeof ProviderConfigurationSchema>;

export type ProvidersConfiguration = z.infer<
  typeof ProvidersConfigurationSchema
>;

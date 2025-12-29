import { z } from "zod";
import { Enums } from "../common";

export const SetClientOptionsSchema = z.object({
  accountSid: z.string(),
  authToken: z.string(),
  fromNumber: z.string(),
});
export type SetClientOptions = z.infer<typeof SetClientOptionsSchema>;

export const CreateMessageOptionsSchema = z.object({
  to: z.string(),
  type: Enums.CampaingType,
  contentSid: z.string().optional(),
  body: z.string().optional(),
  contentVariables: z.record(z.string(), z.string()).optional(),
});
export type CreateMessageOptions = z.infer<typeof CreateMessageOptionsSchema>;

export const TwilioLookupResponseSchema = z.object({
  calling_country_code: z.string(),
  country_code: z.string(),
  phone_number: z.string(),
  national_format: z.string(),
  valid: z.boolean(),
  validation_errors: z.string().nullable(),
  caller_name: z.string().nullable(),
  sim_swap: z.string().nullable(),
  call_forwarding: z.string().nullable(),
  line_status: z.string().nullable(),
  line_type_intelligence: z.string().nullable(),
  identity_match: z.string().nullable(),
  reassigned_number: z.string().nullable(),
  sms_pumping_risk: z.string().nullable(),
  phone_number_quality_score: z.string().nullable(),
  pre_fill: z.string().nullable(),
  url: z.string(),
});
export type TwilioLookupResponse = z.infer<typeof TwilioLookupResponseSchema>;

export const TwilioMessageResponseSchema = z.object({
  account_sid: z.string(),
  api_version: z.string(),
  body: z.string().nullable(),
  date_created: z.string().nullable(),
  date_sent: z.string().nullable(),
  date_updated: z.string().nullable(),
  direction: z.string(),
  error_code: z.number().nullable(),
  error_message: z.string().nullable(),
  from: z.string(),
  num_media: z.string(),
  num_segments: z.string(),
  price: z.string().nullable(),
  price_unit: z.string().nullable(),
  messaging_service_sid: z.string().nullable(),
  sid: z.string(),
  status: Enums.MessageStatus,
  subresource_uris: z.object({
    media: z.string(),
  }),
  to: z.string(),
  uri: z.string(),
});

export type TwilioMessageResponse = z.infer<typeof TwilioMessageResponseSchema>;

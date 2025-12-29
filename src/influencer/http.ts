import * as z from "zod";
import { Enums } from "../common/enums";
import {
  AttributeValuesSchema,
  FillAttributesRequestSchema,
  FillAttributesResponseSchema,
} from "../common";

const InfluencerSchema = z.object({
  id: z.string(),
  name: z.string(),
  status: Enums.InfluencerStatus,
  createdAt: z.date(),
  updatedAt: z.date(),
  logoUrl: z.string(),
  domain: z.string(),
  googleToken: z.string().optional(),
  attributes: AttributeValuesSchema.optional(),
});

// POST /
export const CreateInfluencerRequestSchema = InfluencerSchema.omit({
  createdAt: true,
  updatedAt: true,
});

export const CreateInfluencerResponseSchema = InfluencerSchema.pick({
  id: true,
});

export type CreateInfluencerRequest = z.infer<
  typeof CreateInfluencerRequestSchema
>;
export type CreateInfluencerResponse = z.infer<
  typeof CreateInfluencerResponseSchema
>;

// PUT /
export const UpdateInfluencerRequestSchema = InfluencerSchema.partial().omit({
  createdAt: true,
  updatedAt: true,
});

export const UpdateInfluencerResponseSchema = InfluencerSchema.pick({
  id: true,
});

export type UpdateInfluencerRequest = z.infer<
  typeof UpdateInfluencerRequestSchema
>;
export type UpdateInfluencerResponse = z.infer<
  typeof UpdateInfluencerResponseSchema
>;

// GET /
// query parameter ?id=
export const GetInfluencerRequestSchema = InfluencerSchema.pick({
  id: true,
});

export const GetInfluencerResponseSchema = InfluencerSchema;

export type GetInfluencerRequest = z.infer<typeof GetInfluencerRequestSchema>;
export type GetInfluencerResponse = z.infer<typeof GetInfluencerResponseSchema>;

// GET /list-influencer
export const ListInfluencerResponseSchema = z.array(InfluencerSchema);

export type ListInfluencerResponse = z.infer<
  typeof ListInfluencerResponseSchema
>;

// GET /public-list-influencer
export const PublicListInfluencerResponseSchema = z.array(
  z.object({
    id: z.string(),
    name: z.string(),
    redirectUrl: z.string().optional(),
  }),
);

export type PublicListInfluencerResponse = z.infer<
  typeof PublicListInfluencerResponseSchema
>;

// GET /public
export const PublicGetInfluencerRequestSchema = InfluencerSchema.pick({
  id: true,
});

export const PublicGetInfluencerResponseSchema = InfluencerSchema.pick({
  id: true,
  name: true,
  logoUrl: true,
  domain: true,
  googleToken: true,
  attributes: true,
});

export type PublicGetInfluencerRequest = z.infer<
  typeof PublicGetInfluencerRequestSchema
>;

export type PublicGetInfluencerResponse = z.infer<
  typeof PublicGetInfluencerResponseSchema
>;

// POST /attribute
export const UpdateInfluencerAttributesRequestSchema =
  FillAttributesRequestSchema.extend({
    influencerId: z.string().optional(),
  });

export const UpdateInfluencerAttributesResponseSchema =
  FillAttributesResponseSchema;

export type UpdateInfluencerAttributesRequest = z.infer<
  typeof UpdateInfluencerAttributesRequestSchema
>;
export type UpdateInfluencerAttributesResponse = z.infer<
  typeof UpdateInfluencerAttributesResponseSchema
>;

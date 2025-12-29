import * as z from "zod";
import { Enums } from "./enums";

export const AttributeKeySchema = z.object({
  id: z.string(),
  text: z.string(),
  description: z.string().optional(),
  type: Enums.AttributeType,
  required: z.boolean().optional(),
  options: z
    .object({
      id: z.string(),
      value: z.string(),
    })
    .array()
    .optional(),
});
export type AttributeKey = z.infer<typeof AttributeKeySchema>;

export const AttributeValuesSchema = z.record(
  z.union([z.string(), z.string().array()]),
);
export type AttributeValues = z.infer<typeof AttributeValuesSchema>;

/**
 * Fill attributes
 */
export const FillAttributesRequestSchema = z.object({
  attributes: AttributeValuesSchema,
});

export const FillAttributesResponseSchema = z.object({
  id: z.union([z.string(), z.number()]),
  attributes: AttributeValuesSchema,
});

import * as z from "zod";

export const BinaryPoliciesSchema = z.record(z.string(), z.number().default(0));

export type BinaryPolicies = z.infer<typeof BinaryPoliciesSchema>;

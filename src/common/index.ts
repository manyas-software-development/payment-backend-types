import * as z from "zod";
export * from "./activityLogEvents";
export * from "./attributes";
export * from "./binaryPolicies";
export * from "./country";
export * from "./emails";
export * from "./privacy";
export * from "./providers";
export * from "./enumDetail";
export * from "./enums";
export * from "./error";
export * from "./money";

const OfficerTypeSchema = z.literal("officer");
const AdminTypeSchema = z.literal("admin");
const UserTypeSchema = z.literal("user");

export const ClientTypeSchema = z.enum([
  OfficerTypeSchema.value,
  AdminTypeSchema.value,
  UserTypeSchema.value,
]);
export type ClientType = z.infer<typeof ClientTypeSchema>;

const IssuerBaseTypeSchema = z.literal("mainframe");
export const OfficerIssuerTypeSchema = z.literal(
  `${IssuerBaseTypeSchema}:${OfficerTypeSchema}`,
);
export const AdminIssuerTypeSchema = z.literal(
  `${IssuerBaseTypeSchema}:${AdminTypeSchema}`,
);
export const UserIssuerTypeSchema = z.literal(
  `${IssuerBaseTypeSchema}:${UserTypeSchema}`,
);

export const StringBoolean = z.preprocess((val) => val === "true", z.boolean());

import * as z from "zod";
import { BinaryPoliciesSchema } from "../common";

const AdminSchema = z.object({
  // admin's id
  id: z.number(),
  influencerId: z.string(),
  // admin's email.
  email: z.string().email(),
  // admin's first name.
  firstName: z.string(),
  // admin's last name.
  lastName: z.string(),
  // admin's password.
  password: z.string(),
  // Officer's policies, by module, in a bitmask format
  policies: BinaryPoliciesSchema,
  createdAt: z.date(),
  updatedAt: z.date(),
});

// POST /
export const CreateAdminRequestSchema = AdminSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).partial({
  influencerId: true,
  password: true,
});

export const CreateAdminResponseSchema = AdminSchema.pick({
  id: true,
});

export type CreateAdminRequest = z.infer<typeof CreateAdminRequestSchema>;
export type CreateAdminResponse = z.infer<typeof CreateAdminResponseSchema>;

// PUT /
export const UpdateAdminRequestSchema = z.object({
  id: z.number(),
  email: z.string().optional(),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  policies: BinaryPoliciesSchema.optional(),
});

export const UpdateAdminResponseSchema = z.object({
  id: z.number(),
});

export type UpdateAdminRequest = z.infer<typeof UpdateAdminRequestSchema>;
export type UpdateAdminResponse = z.infer<typeof UpdateAdminResponseSchema>;

// GET /
const AdminResponseSchema = AdminSchema.omit({
  password: true,
});

// query parameter ?id=
export const GetAdminRequestSchema = AdminSchema.pick({
  id: true,
}).extend({
  id: z.preprocess((val) => Number(val), z.number()),
});

export const GetAdminResponseSchema = AdminResponseSchema;

export type GetAdminRequest = z.infer<typeof GetAdminRequestSchema>;
export type GetAdminResponse = z.infer<typeof GetAdminResponseSchema>;

// GET /list-admin
export const ListAdminsRequestSchema = z.object({
  influencerId: z.string().optional(),
  compound: z.string().optional(),
});

export const ListAdminsResponseSchema = z.array(AdminResponseSchema);

export type ListAdminsRequest = z.infer<typeof ListAdminsRequestSchema>;
export type ListAdminsResponse = z.infer<typeof ListAdminsResponseSchema>;

// POST /login
export const LoginAdminRequestSchema = AdminSchema.pick({
  influencerId: true,
  email: true,
  password: true,
});

export const LoginAdminResponseSchema = GetAdminResponseSchema.extend({
  sessionExp: z.number(),
});

export type LoginAdminRequest = z.infer<typeof LoginAdminRequestSchema>;
export type LoginAdminResponse = z.infer<typeof LoginAdminResponseSchema>;

export const DeleteAdminRequestSchema = z.object({
  id: z.coerce.number(),
});

export const DeleteAdminResponseSchema = z.number();

export type DeleteAdminRequest = z.infer<typeof DeleteAdminRequestSchema>;
export type DeleteAdminResponse = z.infer<typeof DeleteAdminResponseSchema>;

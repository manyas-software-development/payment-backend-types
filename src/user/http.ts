import * as z from "zod";
import { AttributeValuesSchema, Enums, StringBoolean } from "../common";
import {
  FillAttributesRequestSchema,
  FillAttributesResponseSchema,
} from "../common";
import { PrivacyConfigurationSchema } from "../common/privacy";

export const namesRegex = /^[^0-9±!@£$%^&*_+§¡€#¢§¶•ªº«<>-?:;|=.,]{2,50}$/;

export const UserSchema = z.object({
  id: z.number(),
  influencerId: z.string(),
  authenticationType: Enums.AuthenticationType.optional(),
  email: z.string().email(),
  alias: z.string().optional(),
  password: z.string(),
  firstName: z.string().regex(namesRegex),
  lastName: z.string().regex(namesRegex),
  phone: z.string(),
  gender: Enums.Gender,
  birthDate: z.coerce.date(),
  createdAt: z.date(),
  updatedAt: z.date(),
  documentType: Enums.DocumentType,
  documentValue: z.string(),
  companyId: z.string(),
  verified: z.boolean(),
  // TODO: move to address table
  country: Enums.Country,
  city: z.string(),
  province: z.string(),
  district: z.string(),
  zipCode: z.string(),
  line1: z.string(),
  line2: z.string(),
  attributes: AttributeValuesSchema,
  privacyConfiguration: PrivacyConfigurationSchema,
  daysSubscribed: z.number(),
});

// POST
export const CreateUserRequestSchema = UserSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  verified: true,
  daysSubscribed: true,
})
  .partial({
    password: true,
    phone: true,
    gender: true,
    birthDate: true,
    documentType: true,
    documentValue: true,
    companyId: true,
    city: true,
    country: true,
    province: true,
    district: true,
    zipCode: true,
    line1: true,
    line2: true,
    attributes: true,
    privacyConfiguration: true,
  })
  .extend({
    reCaptchaToken: z.string().optional(),
  });

export const CreateUserResponseSchema = z.object({
  id: z.number(),
  isNew: z.boolean(),
});

export type CreateUserRequest = z.infer<typeof CreateUserRequestSchema>;
export type CreateUserResponse = z.infer<typeof CreateUserResponseSchema>;

// PUT /
export const UpdateUserRequestSchema = UserSchema.partial()
  .omit({
    id: true,
    email: true,
    password: true,
    createdAt: true,
    updatedAt: true,
    daysSubscribed: true,
  })
  .extend({
    userId: z.number().optional(),
  });

export const UpdateUserResponseSchema = UserSchema.pick({
  id: true,
});

export type UpdateUserRequest = z.infer<typeof UpdateUserRequestSchema>;
export type UpdateUserResponse = z.infer<typeof UpdateUserResponseSchema>;

// GET
// query parameter ?id=
export const GetUserRequestSchema = z.object({
  id: z.coerce.number().optional(),
});

export const GetUserResponseSchema = UserSchema.partial()
  .omit({
    password: true,
  })
  .extend({
    activeRecurrence: z.boolean(),
    planId: z.number().optional(),
  });

export type GetUserRequest = z.infer<typeof GetUserRequestSchema>;
export type GetUserResponse = z.infer<typeof GetUserResponseSchema>;

export const GetUserByAliasRequestSchema = z.object({
  influencerId: z.string(),
  alias: z.string(),
});

export type GetUserByAliasRequest = z.infer<typeof GetUserByAliasRequestSchema>;

// GET /list-users
export const ListUsersRequestSchema = z
  .object({
    detailed: StringBoolean.default(false),
    influencerId: z.string(),
    offset: z.coerce.number(),
    name: z.string(),
    documentValue: z.string(),
    phone: z.string(),
    compound: z.string(),
    creationStart: z.coerce.date(),
    creationEnd: z.coerce.date(),
    limit: z.coerce.number(),
    hasRecurrence: StringBoolean,
    attributes: AttributeValuesSchema,
  })
  .partial();

const DetailedUserResponse = z.object({
  id: z.number(),
  influencerId: z.string(),
  email: z.string().email(),
  firstName: z.string(),
  lastName: z.string(),
  phone: z.string().optional(),
  gender: Enums.Gender.optional(),
  birthDate: z.date().optional(),
  documentType: Enums.DocumentType.optional(),
  documentValue: z.string().optional(),
  // TODO: move to address table
  country: Enums.Country.optional(),
  province: z.string().optional(),
  city: z.string().optional(),
  district: z.string().optional(),
  zipCode: z.string().optional(),
  line1: z.string().optional(),
  activeRecurrence: z
    .object({
      id: z.number(),
      type: Enums.RecurrenceType,
      plan: z.string(),
      startDate: z.date(),
      renewalDate: z.date(),
    })
    .optional(),
});
export const ListUsersResponseSchema = z.array(DetailedUserResponse);

export type ListUsersRequest = z.infer<typeof ListUsersRequestSchema>;
export type ListUsersResponse = z.infer<typeof ListUsersResponseSchema>;

// POST /login
export const LoginUserRequestSchema = UserSchema.pick({
  influencerId: true,
  email: true,
  password: true,
});

export const LoginUserResponseSchema = GetUserResponseSchema;

export type LoginUserRequest = z.infer<typeof LoginUserRequestSchema>;
export type LoginUserResponse = z.infer<typeof LoginUserResponseSchema>;

export const ResetPasswordRequestSchema = z.object({
  email: z.string(),
  influencerId: z.string(),
});

export type ResetPasswordRequest = z.infer<typeof ResetPasswordRequestSchema>;

export const UpdatePasswordRequestSchema = z.object({
  token: z.string().optional(),
  oldPassword: z.string().optional(),
  password: z.string(),
});

export type UpdatePasswordRequest = z.infer<typeof UpdatePasswordRequestSchema>;

export const UpdateAliasRequestSchema = z.object({
  alias: z.string(),
});

export type UpdateAliasRequest = z.infer<typeof UpdateAliasRequestSchema>;

// DELETE /
export const DeleteUserRequestSchema = z.object({
  id: z.coerce.number(),
});

export const DeleteUserResponseSchema = z.number();

export type DeleteUserRequest = z.infer<typeof DeleteUserRequestSchema>;
export type DeleteUserResponse = z.infer<typeof DeleteUserResponseSchema>;

// GET /token
export const GetTokenResponseSchema = z.object({
  token: z.string(),
});

export type GetTokenResponse = z.infer<typeof GetTokenResponseSchema>;

// POST /attribute
export const UpdateUserAttributesRequestSchema =
  FillAttributesRequestSchema.extend({
    userId: z.number().optional(),
    influencerId: z.string().optional(),
  });

export const UpdateUserAttributesResponseSchema = FillAttributesResponseSchema;

export type UpdateUserAttributesRequest = z.infer<
  typeof UpdateUserAttributesRequestSchema
>;
export type UpdateUserAttributesResponse = z.infer<
  typeof UpdateUserAttributesResponseSchema
>;

// POST /google-signin
export const UserGoogleSignInSchema = z.object({
  influencerId: z.string(),
  idToken: z.string(),
});

export type UserGoogleSignIn = z.infer<typeof UserGoogleSignInSchema>;

export const FreeUserSchema = z.object({
  email: z.string().email(),
  firstName: z.string(),
  lastName: z.string(),
  phone: z.string().optional(),
  documentType: Enums.DocumentType.optional(),
  documentValue: z.string().optional(),
});
export const OnboardFreeUsersRequestSchema = z.array(FreeUserSchema);

export type OnboardFreeUsersRequest = z.infer<
  typeof OnboardFreeUsersRequestSchema
>;

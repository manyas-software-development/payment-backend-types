import * as z from "zod";
import { Enums } from "../common/enums";
import { threeDSAuthentication } from "../ext/culqi";
import { CreditCardSchema } from "../ext/payU";

/**
 * Public card
 */
export const PublicUserCard = z.object({
  // uuid v4
  id: z.number(),
  default: z.boolean(),
  provider: Enums.PaymentProvider,
  number: z.string(),
  brand: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type PublicUserCard = z.infer<typeof PublicUserCard>;

/**
 * Add card on user
 */
export const AddCardOnUserRequestSchema = z.object({
  provider: Enums.PaymentProvider,
  tokenId: z.string().optional(),
  authentication_3DS: threeDSAuthentication.optional(),
  creditCard: CreditCardSchema.optional(),
});

export const AddCardOnUserResponseSchema = PublicUserCard;

export type AddCardOnUserRequest = z.infer<typeof AddCardOnUserRequestSchema>;
export type AddCardOnUserResponse = z.infer<typeof AddCardOnUserResponseSchema>;

/**
 * List user cards
 */
export const ListUserCardsRequestSchema = z.object({
  userId: z.coerce.number(),
});

export const ListUserCardsResponseSchema = z.object({
  cards: z.array(PublicUserCard),
});

export type ListUserCardsRequest = z.infer<typeof ListUserCardsRequestSchema>;
export type ListUserCardsResponse = z.infer<typeof ListUserCardsResponseSchema>;

/**
 * Set default card
 */
export const SetDefaultCardRequestSchema = z.object({
  id: z.number(),
});

export const SetDefaultCardResponseSchema = PublicUserCard;

export type SetDefaultCardRequest = z.infer<typeof SetDefaultCardRequestSchema>;
export type SetDefaultCardResponse = z.infer<
  typeof SetDefaultCardResponseSchema
>;

/**
 * Delete card
 */
export const DeleteUserCardRequestSchema = z.object({
  id: z.number(),
});

export type DeleteUserCardRequest = z.infer<typeof DeleteUserCardRequestSchema>;

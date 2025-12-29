import { z } from "zod";

export const ActivityLogEventsEnum = z.enum([
  // user, admin, officer
  "CREATE_ACCOUNT",
  "LOGIN",
  "SIGNIN_GOOGLE",
  "LOGOUT",
  "UPDATE_ACCOUNT",
  "UPDATE_PASSWORD",
  "RESET_PASSWORD",
  "DELETE_ACCOUNT",
  // recurrence
  "CREATE_RECURRENCE",
  "UPDATE_RECURRENCE",
  // payment
  "CREATE_PAYMENT",
  // payment provider event
  "EXT_CREATE_USER",
  "EXT_CREATE_CARD",
  "EXT_CREATE_CHARGE",
  // transaction
  "CREATE_TRANSACTION",
  // event
  "EVENT_PARTICIPATION",
  "CREATE_EVENT",
  "UPDATE_EVENT",
  "DELETE_EVENT",
  // pchujoy v2 prizes, events and promotions
  "CLICK_CARD",
  "CLICK_BUTTON",
]);

export type ActivityLogEvent = z.infer<typeof ActivityLogEventsEnum>;

export const ActivityLogRequestSchema = z.object({
  influencerId: z.string().optional(),
  clientType: z.enum(["user", "admin", "officer"]).optional(),
  clientId: z.number().optional(),
  type: ActivityLogEventsEnum,
  status: z.enum(["SUCCESS", "FAIL"]),
  message: z.string().optional(),
  request: z.string().optional(),
  timestamp: z.coerce.date(),
});

export type ActivityLogRequest = z.infer<typeof ActivityLogRequestSchema>;

export const ListActivityLogRequestSchema = z.object({
  influencerId: z.string().optional(),
  clientId: z.number().optional(),
  type: ActivityLogEventsEnum.optional(),
  status: z.enum(["SUCCESS", "FAIL"]).optional(),
  limit: z.number().optional(),
  lastEvaluatedKey: z.string().optional(),
});

export type ListActivityLogRequest = z.infer<
  typeof ListActivityLogRequestSchema
>;

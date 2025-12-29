import * as z from "zod";

export const HttpApiErrorSchema = z.object({
  code: z.string(),
  message: z.string(),
  data: z.unknown(),
});

export type HttpApiError = z.infer<typeof HttpApiErrorSchema>;

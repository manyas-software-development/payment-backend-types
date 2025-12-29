import * as z from "zod";

export const PrivacyConfigurationSchema = z
  .object({
    privateProfile: z.boolean(),
    hideFace: z.boolean(),
    allowNews: z.boolean(),
    allowNotifications: z.boolean(),
  })
  .partial();

export type PrivacyConfiguration = z.infer<typeof PrivacyConfigurationSchema>;

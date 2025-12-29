import * as z from "zod";
import { Enums } from "./enums";

export const EmailTemplateSchema = z.record(
  Enums.EmailTemplateType,
  z
    .object({
      type: Enums.EmailTemplateType,
      template: z.string(),
      subject: z.string(),
      from: z.string().email(),
      cc: z.string().email(),
      bcc: z.string().email(),
    })
    .partial(),
);

export const EmailsConfigurationSchema = z.object({
  templates: EmailTemplateSchema,
});

export type EmailsConfiguration = z.infer<typeof EmailsConfigurationSchema>;

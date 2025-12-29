import { z } from "zod";

export const MoneySchema = z.string().regex(/^\d+(\.\d{1,2})?$/, {
  message: "Must be a number with zero to two decimal places",
});

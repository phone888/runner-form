import { z } from "zod";
import messages from "../../validation/messages";

export const LoginField = {
  Username: "ຊື່",
  Email: "ອີເມວ",
} as const;

export const loginSchema = z.object({
  name: z.string().nonempty(`${LoginField.Username} ${messages.string}`),
  email: z.string().email(`${LoginField.Email} ${messages.email}`),
});

export type LoginInput = z.infer<typeof loginSchema>;

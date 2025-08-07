import { z } from "zod";
import messages from "../../../validation/messages";

export const UserField = {
  Username: "ຊື່ຜູ້ໃຊ້",
  Email: "ອີເມວ",
  Password: "ລະຫັດຜ່ານ",
  ConfirmPassword: "ຢືນຢັນລະຫັດຜ່ານ",
} as const;

export const usersSchema = z
  .object({
    username: z.string().min(2, `${UserField.Username} ${messages.nonEmpty}`),
    email: z
      .string()
      .email(`${UserField.Email} ${messages.nonEmpty} ${messages.email}`),
    password: z.string().min(8, `${UserField.Password} ${messages.minLength}`),
    confirmPassword: z
      .string()
      .min(8, `${UserField.ConfirmPassword} ${messages.minLength}`),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: `${UserField.ConfirmPassword} ${messages.match}`,
    path: ["confirmPassword"],
  });

export type UserSchemaType = z.infer<typeof usersSchema>;

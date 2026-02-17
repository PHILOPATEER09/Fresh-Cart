import z from "zod";


export const forgetPasswordSchema = z.object({
  email: z
    .string()
    .nonempty("Email is required")
    .email("Please enter a valid email address"),
});

export type ForgetPasswordValues = z.infer<typeof forgetPasswordSchema>;


export const verifyCodeSchema = z.object({
  code: z
    .string()
    .length(6, "Code must be complete")
    .regex(/^\d+$/, "Code must only contain numbers"),
});

export type VerifyCodeValues = z.infer<typeof verifyCodeSchema>;
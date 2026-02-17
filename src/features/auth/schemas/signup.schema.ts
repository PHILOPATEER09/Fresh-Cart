import { z } from "zod";

export const signupschema = z
  .object({
    name: z
      .string()
      .nonempty("Name is Required")
      .min(3, "Name must be at least 3 characters long")
      .max(25, "Name must be at most 25 characters long"),

  

    email: z.string().nonempty('email is required').pipe(z.email('invalid email address')) ,

    password: z
      .string()
      .nonempty('password is required')
      .min(8, "Password must be at least 8 characters long")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/, "Password must contain at least one special character")
      .max(100, "Password must be at most 100 characters long"),

    rePassword: z.string()
      .nonempty('confirm password is required')
      .min(8, "Confirm Password must be at least 8 characters long")
      .max(100, "Confirm Password must be at most 100 characters long"),

    phone: z
      .string()
      .nonempty('phone is required')
      .regex(/^(\+2)?01[0125][0-9]{8}$/, "Please enter a valid Egyptian phone number"),

    term1: z.boolean().refine((value) => value === true, {
      message: "You must accept the terms and conditions",
    }),

    term2: z.boolean().refine((value) => value === true, {
      message: "You must accept the privacy policy",
    }),
  })
  .refine((data) => data.password === data.rePassword, {
    path: ["rePassword"], 
    message: "Passwords do not match",
    // show error under confirm password field
  });

export  type SignupFormValues = z.infer<typeof signupschema>

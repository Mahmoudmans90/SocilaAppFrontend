import z, { string } from "zod";

const LoginSchema = z.object({
  email: z.email({ error: "Ivalid Email Address" }),
  password: string("password is required")
    .min(6, "password can`t be less than 6 characters")
    .max(30, "password can`t be more than 20 characters"),
});
export const LoginValidate = (data) => {
  try {
    const payload = LoginSchema.parse(data);
    return { success: true, payload };
  } catch (error) {
    const errors = JSON.parse(error);
    return { success: false, errors };
  }
};

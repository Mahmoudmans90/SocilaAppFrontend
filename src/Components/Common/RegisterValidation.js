import z from "zod";
export const passwordValidionWithZod = (filed) => {
  return z
    .string({ error: filed + " is required" })
    .regex(
      /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/,
      filed +
        " cant be less than 8 characters and must have apperCase and LowerCase ",
    );
};
export const validategander = z
  .string("Gender is Requierd")
  .min(1, "Gender is Requierd");
export const validatePhoneWithZod = z
  .string("phone is Required and must be a Vlaid Phone Number")
  .regex(
    /^[\\+]?[(]?[0-9]{3}[)]?[-\s\\.]?[0-9]{3}[-\s\\.]?[0-9]{8}$/,
    "Please enter a valid phone number in the format: (XXX) XXX-XXXXXXXX or +XXX-XXX-XXXXXXXX.",
  );
export const validateage = z
  .number("age is Required and must be a number")
  .min(10, "Age Cant be less than 10")
  .max(100, "Age Cant be More Than 100");

export const userNameValidationWithZod = z
  .string({ error: "userName is Required" })
  .min(2, "user name can not be less than 2 chars")
  .max(15, "user name can not be more than 15 chars");
export const RegisterSchema = z.object({
  userName: userNameValidationWithZod,
  email: z.email({ error: "Ivalid Email Address" }),
  password: passwordValidionWithZod("password"),
  rePassword: passwordValidionWithZod("Confirm password"),
  phone: validatePhoneWithZod,
  age: validateage,
  gender: validategander,
});
export const registerValidate = (data) => {
  try {
    const payload = RegisterSchema.parse(data);
    return { success: true, payload };
  } catch (error) {
    const errors = JSON.parse(error);
    return { success: false, errors };
  }
};

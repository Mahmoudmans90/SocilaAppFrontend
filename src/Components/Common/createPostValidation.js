import z from "zod";

export const postSchema = z.object({
  title: z
    .string("title cant be less than 5 charcters")
    .min(5, "title cant be less than 5 charcters")
    .max(100, "title cant be more than 100 character"),
  content: z
    .string("content cant be less than 5")
    .min(5, "content cant be less than 5")
    .max(1000, "content cant be more than 1000 charcter"),
  post_image: z.file("Post Image is required"),
});
export const postUpdateSchema = z.object({
  title: z
    .string("title cant be less than 5 charcters")
    .min(5, "title cant be less than 5 charcters")
    .max(100, "title cant be more than 100 character"),
  content: z
    .string("content cant be less than 5")
    .min(5, "content cant be less than 5")
    .max(1000, "content cant be more than 1000 charcter"),
});
export const craetePostValidate = (data) => {
  try {
    data.post_image = data.post_image[0];
    const payload = postSchema.parse(data);
    return { success: true, payload };
  } catch (error) {
    const errors = JSON.parse(error);
    return { success: false, errors };
  }
};
export const UpdatePostValidate = (data) => {
  try {
    data.post_image = data.post_image[0] ?? undefined;
    const payload = postUpdateSchema.parse(data);
    return { success: true, payload };
  } catch (error) {
    const errors = JSON.parse(error);
    return { success: false, errors };
  }
};

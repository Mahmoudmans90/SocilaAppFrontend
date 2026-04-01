export const callIpdatePostApi = async (postId, accessToken, body) => {
  const form_data = new FormData();
  form_data.append("title", body.title);
  form_data.append("content", body.content);
  if (body.post_image) {
    form_data.append("post_image", body.post_image);
  }
  const response = await fetch(
    "http://localhost:3000/post/update-post/" + postId,
    {
      method: "PATCH",
      headers: {
        authorization: accessToken,
      },
      body: form_data,
    },
  );
  const data = await response.json();
  return data;
};

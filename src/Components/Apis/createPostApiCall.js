export const craetePostApiCall = async (form, token) => {
  const res = await fetch("http://localhost:3000/post/create-new-post", {
    method: "POST",
    headers: {
      authorization: token,
    },
    body: form,
  });
  const resdata = await res.json();
  return resdata;
};

export const callUpdateProfileApi = async (form, token) => {
  console.log(token);

  const res = await fetch("http://localhost:3000/user/update-profile/", {
    method: "PATCH",
    headers: {
      authorization: token,
    },
    body: form,
  });
  const data = await res.json();
  return data;
};

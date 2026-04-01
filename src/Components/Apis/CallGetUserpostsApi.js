export default async function CallGetUserpostsApi(token) {
  const response = await fetch("http://localhost:3000/post/get-user-posts", {
    method: "GET",
    headers: {
      authorization: token,
    },
  });
  const data = await response.json();
  return data;
}

export const CallGetAllpostsApi = async () => {
  const response = await fetch("http://localhost:3000/post/get-all-posts", {});
  const data = await response.json();
  return data;
};

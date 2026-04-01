export const refreshtokenapi = async () => {
  const res = await fetch("http://localhost:3000/auth/refresh", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });
  const { user, accessToken } = await res.json();
  return { user, accessToken };
};

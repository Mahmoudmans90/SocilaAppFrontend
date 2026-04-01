import { toast } from "react-toastify";

export const loginApi = async (data) => {
  try {
    const response = await fetch("http://localhost:3000/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
      credentials: "include",
    });
    const res = await response.json();
    if (!res.success) {
      if (res.path == "password") {
        toast.error("ًًWrong Credentials", {
          position: "top-center",
        });
        return false;
      }
      toast.error(res.message, {
        position: "top-center",
      });
      return false;
    }
    return res;
  } catch (error) {
    console.log(error);

    toast.error("something went Wrong", {
      position: "top-center",
    });
  }
};

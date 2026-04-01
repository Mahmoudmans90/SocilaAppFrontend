import { toast } from "react-toastify";

export const CallRegisterApi = async (body) => {
  try {
    const res = await fetch("http://localhost:3000/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    const response = await res.json();
    return response;
  } catch (error) {
    console.log(error);
    toast.error("SomeThimg Went Wrong", {
      position: "top-center",
    });
  }
};

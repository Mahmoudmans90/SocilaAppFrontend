import { Form, Input, Button } from "@heroui/react";
import { toast } from "react-toastify";
import { loginApi } from "../Apis/login.api";
import AcmeLogo from "../UtilsComponents/Logo";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { EyeFilledIcon, EyeSlashFilledIcon } from "../UtilsComponents/Password";
import { LoginValidate } from "../Common/LoginValidation";
import { AuthContext } from "../AuthContext/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import About from "../About/About";

export default function Login() {
  const navigate = useNavigate();
  const { loginContext } = useContext(AuthContext);
  const [isVisible, setIsVisible] = useState(false);
  const toggleVisibility = () => setIsVisible(!isVisible);
  const form = useForm({
    email: "",
    password: "",
  });
  const { register, handleSubmit } = form;
  const handelLogin = async (data) => {
    const validate = LoginValidate(data);
    if (!validate.success) {
      validate.errors.forEach((err, index) => {
        toast.error(err.message, {
          position: "top-center",
          delay: index * 1000,
        });
      });
      return;
    }
    const response = await loginApi(validate.payload);
    if (!response) {
      return;
    }

    loginContext(response);
    navigate("/");
  };
  return (
    <div className="flex w-full flex-row-reverse gap-3 items-center justify-center min-h-screen">
      <div className="bg-slate-900 w-full  sm:w-[90%] md:w-[50%] lg:w-[30%] mx-auto md:mr-10 p-7 mt-5 mb-20 rounded-3xl border-slate-500">
        <h1 className="text-3xl text-center  font-bold mb-3 flex justify-center items-center flex-col">
          <AcmeLogo /> Login
        </h1>
        <Form className="w-full" onSubmit={handleSubmit(handelLogin)}>
          {/* email */}
          <Input
            label="Email"
            className="text-slate-100"
            labelPlacement="inside"
            placeholder="Enter your email"
            {...register("email")}
            type="email"
          />

          {/* password */}
          <Input
            className="text-slate-100"
            endContent={
              <button
                aria-label="toggle password visibility"
                className="focus:outline-solid outline-transparent"
                type="button"
                onClick={toggleVisibility}
              >
                {isVisible ? (
                  <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
                ) : (
                  <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
                )}
              </button>
            }
            label="Password"
            placeholder="Enter your password"
            {...register("password")}
            type={isVisible ? "text" : "password"}
          />

          <Button
            type="submit"
            className="w-full text-white font-semibold text-1xl py-6"
            variant="bordered"
          >
            Login
          </Button>
          <Link
            className="font-semibold text-slate-100 border-b-1"
            to={"/register"}
          >
            Create New Account
          </Link>
        </Form>
      </div>
      <About />
    </div>
  );
}

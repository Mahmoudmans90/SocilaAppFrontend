import { Form, Input, Button, Select, SelectItem } from "@heroui/react";
import { toast } from "react-toastify";

import AcmeLogo from "../UtilsComponents/Logo";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { EyeFilledIcon, EyeSlashFilledIcon } from "../UtilsComponents/Password";
import {
  passwordValidionWithZod,
  RegisterSchema,
  registerValidate,
  userNameValidationWithZod,
  validateage,
  validategander,
  validatePhoneWithZod,
} from "../Common/RegisterValidation";
import { CallRegisterApi } from "../Apis/Register.api";
import { Link, useNavigate } from "react-router-dom";
import About from "../About/About";
const genders = [
  { key: "male", label: "male" },
  { key: "female", label: "female" },
];
let dateNow = Date.now();
export default function Register() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const toggleVisibility = () => setIsVisible(!isVisible);
  const [isVisible2, setIsVisible2] = useState(false);
  const toggleVisibility2 = () => setIsVisible2(!isVisible2);
  const form = useForm({
    userName: "",
    email: "",
    password: "",
    rePassword: "",
    phone: "",
    age: "",
    gender: "",
  });

  const { register, handleSubmit } = form;
  const handelRegister = async (data) => {
    data.age = Math.floor(
      (dateNow - new Date(data.age)) / (1000 * 60 * 60 * 24 * 365),
    );
    const validate = registerValidate(data);
    if (!validate.success) {
      return;
    }
    const response = await CallRegisterApi(validate.payload);
    if (!response.success) {
      toast.error(response.message, {
        position: "top-center",
      });
      return;
    }

    toast.success("you registerd successfuly", {
      position: "top-center",
    });
    navigate("/login");
  };

  return (
    <div className="flex w-full flex-row-reverse gap-3 items-center justify-center">
      <div className="bg-slate-900  w-full sm:w-[90%] md:w-[50%] lg:w-[30%] mx-auto md:mr-10 px-7 py-6 mt-5 mb-20 rounded-3xl ">
        <h1 className="text-3xl text-center font-bold mb-5 text-white border-slate-400 flex justify-center items-center flex-col">
          <AcmeLogo /> Register
        </h1>
        <Form className="w-full" onSubmit={handleSubmit(handelRegister)}>
          {/* UserName */}

          <Input
            label="userName"
            labelPlacement="inside"
            {...register("userName")}
            placeholder="Enter your userName"
            type="userName"
            validate={(value) => {
              try {
                userNameValidationWithZod.parse(value);
                return null;
              } catch (error) {
                return JSON.parse(error.message)[0].message;
              }
            }}
          />
          {/* email */}
          <Input
            label="Email"
            labelPlacement="inside"
            className="text-slate-100 "
            placeholder="Enter your email"
            {...register("email")}
            type="email"
            validate={(value) => {
              if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                return "Please enter a valid email address";
              }
              return null;
            }}
          />
          {/* Gender */}
          <Select
            {...register("gender")}
            label="Select Your Gender"
            placeholder="Select Your Gender"
            className="text-slate-100"
            validate={(value) => {
              try {
                validategander.parse(value);
                return null;
              } catch (error) {
                return JSON.parse(error.message)[0].message;
              }
            }}
          >
            {genders.map((Gender) => (
              <SelectItem key={Gender.key}>{Gender.label}</SelectItem>
            ))}
          </Select>

          {/* Age */}
          <Input
            label="Age"
            labelPlacement="inside"
            {...register("age")}
            placeholder="Enter your Age"
            className="text-secondary-800"
            type="date"
            validate={(value) => {
              let age = Math.floor(
                (Date.now() - new Date(value)) / (1000 * 60 * 60 * 24 * 365),
              );

              try {
                validateage.parse(age);
                return null;
              } catch (error) {
                return JSON.parse(error.message)[0].message;
              }
            }}
          />
          {/* phone */}
          <Input
            label="phone"
            labelPlacement="inside"
            {...register("phone")}
            placeholder="Enter your phone"
            className="text-slate-100"
            type="tel"
            validate={(value) => {
              try {
                validatePhoneWithZod.parse(value);
                return null;
              } catch (error) {
                return JSON.parse(error.message)[0].message;
              }
            }}
          />

          {/* password */}
          <Input
            className="text-slate-100"
            validate={(value) => {
              try {
                passwordValidionWithZod("password").parse(value);
                return null;
              } catch (error) {
                return JSON.parse(error.message)[0].message;
              }
            }}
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
          {/* confirm password */}
          <Input
            className=" "
            validate={(value) => {
              try {
                passwordValidionWithZod("confirmPassword").parse(value);
                return null;
              } catch (error) {
                return JSON.parse(error.message)[0].message;
              }
            }}
            endContent={
              <button
                aria-label="toggle password visibility"
                className="focus:outline-solid outline-transparent"
                type="button"
                onClick={toggleVisibility2}
              >
                {isVisible2 ? (
                  <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
                ) : (
                  <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
                )}
              </button>
            }
            label="Confirm Password"
            {...register("rePassword")}
            placeholder="Enter your confirm password"
            type={isVisible2 ? "text" : "password"}
          />

          <Button
            type="submit"
            className="w-full text-white font-semibold text-1xl py-6"
            variant="bordered"
          >
            Register
          </Button>
          <Link className="font-semibold  border-b-1 " to={"/login"}>
            Already Have Account go to login .
          </Link>
        </Form>
      </div>
      <About />
    </div>
  );
}

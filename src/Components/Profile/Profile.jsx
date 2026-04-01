import React, { useContext, useState } from "react";
import { Form, Input, Button } from "@heroui/react";
import { AuthContext } from "../AuthContext/AuthContext";
import { callUpdateProfileApi } from "../Apis/updateProfile.api";
import { toast } from "react-toastify";
import { refreshtokenapi } from "../Apis/refreshtoken.api";

export default function Profile() {
  const { getLoginInfo, loginContext, isAccessTokenExpired } =
    useContext(AuthContext);
  const form = new FormData();
  const [profie_pic, setProfile_pic] = useState(null);
  const handelSubmit = async (e) => {
    e?.preventDefault();
    form.append("profile", profie_pic);
    let res;
    if (isAccessTokenExpired()) {
      const refreshRes = await refreshtokenapi();
      res = await callUpdateProfileApi(form, refreshRes.accessToken);
      loginContext({ accessToken: refreshRes.accessToken, user: res.user });
    } else {
      res = await callUpdateProfileApi(form, getLoginInfo().accessToken);
      loginContext({ accessToken: getLoginInfo().accessToken, user: res.user });
    }

    toast.success("Profile page updated successfuly");
  };

  return (
    <div className="w-100 md:w-[70%]  mx-auto py-20">
      <h1 className="text-center my-5 text-5xl font-semibold ">
        Update Your Profile
      </h1>
      <Form
        className="w-full justify-center items-center space-y-4"
        id="Form"
        onSubmit={async (e) => await handelSubmit(e)}
      >
        <div className="flex flex-col gap-4 w-full">
          <Input
            label="Name"
            labelPlacement="inside"
            name="name"
            value={getLoginInfo().userInfo.userName}
            disabled
            placeholder="Enter your name"
          />

          <Input
            label="Email"
            value={getLoginInfo().userInfo.email}
            disabled
            labelPlacement="inside"
            name="email"
            placeholder="Enter your email"
            type="email"
          />
          <div className="w-50 h-50 overflow-hidden">
            <img
              src={
                "http://localhost:3000/" + getLoginInfo().userInfo.profile_pic
              }
              className="w-full"
            />
          </div>
          <Input
            label="Profile Picture"
            labelPlacement="inside"
            onChange={(e) => setProfile_pic(e.target.files[0])}
            type="file"
          />

          <div className="flex gap-4">
            <Button
              className="w-full"
              color="warning"
              type="submit"
              variant="shadow"
            >
              Update Profile
            </Button>
            <Button type="reset" variant="shadow">
              Reset
            </Button>
          </div>
        </div>
      </Form>
    </div>
  );
}

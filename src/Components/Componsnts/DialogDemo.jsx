import * as React from "react";
import { Dialog } from "radix-ui";
import { Cross2Icon } from "@radix-ui/react-icons";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { craetePostValidate } from "../Common/createPostValidation";
import { craetePostApiCall } from "../Apis/createPostApiCall";
import { AuthContext } from "../AuthContext/AuthContext";
import { refreshtokenapi } from "../Apis/refreshtoken.api";
const DialogDemo = () => {
  const { getLoginInfo, loginContext, isAccessTokenExpired, IsloggedIn } =
    React.useContext(AuthContext);
  const form = useForm({
    title: "",
    content: "",
    post_image: "",
  });
  const { register, handleSubmit } = form;
  const handeCreatePost = async (data) => {
    const validate = craetePostValidate(data);
    if (!validate.success) {
      validate.errors.forEach((element, index) => {
        toast.error(element.message, {
          delay: index * 1000,
          position: "top-center",
        });
      });
      return;
    }
    let formData = new FormData();
    formData.append("post_image", validate.payload.post_image);
    formData.append("title", validate.payload.title);
    formData.append("content", validate.payload.content);
    let res;
    if (isAccessTokenExpired()) {
      const refreshData = await refreshtokenapi();
      if (refreshData.message === "No refresh token") {
        toast.error("Some Thing Went Wrong", {
          delay: 100,
          position: "top-center",
        });
        return;
      }
      loginContext(refreshData);
      res = await craetePostApiCall(formData, refreshData.accessToken);
    } else {
      res = await craetePostApiCall(formData, getLoginInfo().accessToken);
    }
    if (!res.success) {
      toast.error(res.message, {
        delay: 100,
        position: "top-center",
      });
      return;
    }
    toast.success("Post Created successfuly", {
      delay: 100,
      position: "top-center",
    });
    document.getElementById("close").click();
  };
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button className=" w-full inline-flex items-center justify-center   font-semibold leading-none text-violet11 outline-none outline-offset-1 hover:bg-mauve3 focus-visible:outline-2 focus-visible:outline-violet6 select-none text-3xl">
          Create New Post
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 data-[state=open]:animate-overlayShow" />
        <Dialog.Content className="fixed left-1/2 top-1/2 max-h-[85vh] w-[100vw] md:w-[50vw] bg-slate-900 border border-slate-700/50 -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-gray1 p-[25px] shadow-[var(--shadow-6)] focus:outline-none data-[state=open]:animate-contentShow">
          <Dialog.Title className="m-0 text-xl text-center text-slate-100 font-medium text-mauve12 my-5">
            Create New Post
          </Dialog.Title>

          <fieldset className="mb-[15px] flex items-center gap-5">
            <textarea
              {...register("title")}
              className="flex h-[50px] bg-slate-100 resize-none w-full flex-1 items-center justify-center rounded p-2.5 text-[15px] leading-none text-violet11 shadow-[0_0_0_1px] shadow-violet7 outline-none focus:shadow-[0_0_0_2px] focus:shadow-violet8"
              placeholder="What are You thinkiing About ."
            ></textarea>
          </fieldset>
          <fieldset className="mb-[15px] flex items-center flex-col gap-1">
            <label className="w-full text-slate-100">Add Image</label>
            <input
              {...register("post_image")}
              className="flex h-[50px] bg-slate-100 resize-none w-full flex-1 items-center justify-center rounded p-2.5 text-[15px] leading-none text-violet11 shadow-[0_0_0_1px] shadow-violet7 outline-none focus:shadow-[0_0_0_2px] focus:shadow-violet8"
              id="name"
              type="file"
            />
          </fieldset>
          <fieldset className="mb-[15px] flex items-center gap-5">
            <textarea
              className="inline-flex bg-slate-100 h-[100px] resize-none w-full flex-1 items-center justify-center rounded px-2.5 text-[15px] leading-none text-violet11 shadow-[0_0_0_1px] shadow-violet7 outline-none focus:shadow-[0_0_0_2px] focus:shadow-violet8"
              {...register("content")}
              placeholder="post Content ...."
            ></textarea>
          </fieldset>
          <div className="mt-[25px] flex justify-end">
            <Dialog.Close asChild>
              <button
                onClick={handleSubmit(handeCreatePost)}
                className="inline-flex h-[35px] bg-slate-800 text-slate-100 border-slate-600/50 mx-auto items-center justify-center rounded bg-green4 px-[20px] py-5 font-medium leading-none text-green11 outline-none outline-offset-1 hover:bg-green5 focus-visible:outline-2 focus-visible:outline-green6 select-none"
              >
                Create Post
              </button>
            </Dialog.Close>
          </div>
          <Dialog.Close asChild>
            <button
              id="close"
              className="absolute border border-slate-100 right-2.5 top-2.5 inline-flex size-[25px] appearance-none items-center justify-center rounded-full text-violet11 bg-gray3 hover:bg-violet4 focus:shadow-[0_0_0_2px] focus:shadow-violet7 focus:outline-none"
              aria-label="Close"
            >
              <Cross2Icon color="white" />
            </button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default DialogDemo;

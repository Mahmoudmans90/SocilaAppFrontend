import { Heart, MessageSquare, MessageSquarePlus } from "lucide-react";
import { useContext, useState } from "react";
import { AuthContext } from "../AuthContext/AuthContext";
import { Form, Input, Button, Textarea } from "@heroui/react";
import { toast } from "react-toastify";
import { Check, Settings, Trash } from "lucide-react";
import Comment from "./Comment";
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/react";
import { useForm } from "react-hook-form";
import { callIpdatePostApi } from "../Common/callUpdatePost.api";
import { UpdatePostValidate } from "../Common/createPostValidation";
export default function Post({ post }) {
  const form = useForm({
    title: post.title,
    content: post.content,
    post_image: "",
  });
  const { register, handleSubmit } = form;
  const { getLoginInfo } = useContext(AuthContext);
  const [updating, setUpdateing] = useState(false);

  const handeUpdatePost = async (data) => {
    const validateDate = UpdatePostValidate(data);
    if (!validateDate.success) {
      toast.error(validateDate.errors[0].message, { position: "top-center" });
      return;
    }
    const response = await callIpdatePostApi(
      post._id,
      getLoginInfo().accessToken,
      validateDate.payload,
    );
    if (response.success) {
      toast.success("Post Updated Successfuly");
      setUpdateing(false);
    }
  };
  const PostOwner = getLoginInfo().userInfo._id === post.user_id._id;
  const handelLike = async (postId) => {
    await fetch("http://localhost:3000/post/like/" + postId, {
      method: "POST",
      headers: {
        Authorization: getLoginInfo().accessToken,
      },
    });
  };
  const [commentVal, setCommentVal] = useState("");
  const handelAddComment = async () => {
    const body = { text: commentVal };

    const response = await fetch(
      "http://localhost:3000/post/create-comment/" + post._id,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: getLoginInfo().accessToken,
        },
        body: JSON.stringify(body),
      },
    );
    const data = await response.json();
    if (data.success) {
      toast.success("Comment Addedd Successfuly", { position: "top-center" });
      document.getElementById(post._id).reset();
      document.getElementById(post._id).classList.add("hidden");
    }
  };

  async function handeleDelete(postId) {
    const resoonse = await fetch(
      "http://localhost:3000/post/delete-post/" + postId,
      {
        method: "DELETE",
        headers: {
          authorization: getLoginInfo().accessToken,
        },
      },
    );
    const data = await resoonse.json();
    if (data.success) {
      toast.success("post Deleted successfuy", {
        position: "top-center",
      });
    }
  }

  return (
    <div className="p-5 rounded-2xl w-full md:w-[70%] border border-slate-800 bg-slate-900/50 backdrop-blur-md transition hover:border-violet-500/40  hover:shadow-[0_0_25px_rgba(139,92,246,0.08)] ">
      <div className="flex justify-between">
        <div className="flex items-center  gap-3">
          <div className="h-15 w-15 rounded-full overflow-hidden">
            <img
              className="w-full h-full object-cover"
              src={"http://localhost:3000/" + post?.user_id?.profile_pic}
              alt=""
            />
          </div>
          <div className="space-y-2 text-center sm:text-left">
            <div className="space-y-0.5">
              <p className="text-lg font-semibold text-slate-200">
                {post?.user_id?.userName}
              </p>
              <p className="font-medium text-slate-200">
                {post?.user_id?.email}
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col">
          {PostOwner && (
            <Dropdown>
              <DropdownTrigger>
                <Button variant="shadow">
                  <Settings />
                </Button>
              </DropdownTrigger>
              <DropdownMenu aria-label="Static Actions">
                <DropdownItem onClick={() => setUpdateing(true)}>
                  Edit Post
                </DropdownItem>
                <DropdownItem
                  className="text-danger"
                  onClick={() => handeleDelete(post._id)}
                  color="danger"
                >
                  Delete Post
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          )}
        </div>
      </div>
      <div className="mt-5 text-slate-300 leading-7">
        {updating ? (
          <>
            <Form
              id="form"
              onSubmit={handleSubmit(handeUpdatePost)}
              className="w-full  justify-center items-center space-y-4"
            >
              <div className="flex flex-col gap-4 w-[75%] my-5">
                <Input
                  labelPlacement="inside"
                  defaultValue={post.title}
                  {...register("title")}
                  validate={(value) => {
                    if (value < 5) {
                      return "Title Cant be less Than 5 charcters";
                    }
                    if (value > 100) {
                      return "Title Cant be less more than 100 charcters";
                    }
                    return null;
                  }}
                  label="title"
                  placeholder="Enter your Post Title"
                />
                <div className="flex justify-center items-center">
                  <img
                    src={"http://localhost:3000/" + post?.image}
                    className=" h-50 object-cover"
                    alt=""
                  />
                </div>
                <Input
                  labelPlacement="inside"
                  type="file"
                  className="text-slate-600"
                  {...register("post_image")}
                  label="post image"
                  placeholder="Enter your Post post image"
                />

                <Textarea
                  {...register("content")}
                  label="Description"
                  defaultValue={post.content}
                  placeholder="Enter your description"
                />

                <div className="flex gap-4">
                  <Button className="w-full" color="warning" type="submit">
                    Update Post
                  </Button>
                </div>
              </div>
            </Form>
          </>
        ) : (
          <>
            <h4 className="font-bold text-large">{post.title}</h4>
            <p className="font-bold text-large max-w-full wrap-break-word">
              {post.content}
            </p>
          </>
        )}
      </div>
      {post.image != "" && !updating && (
        <>
          <div className="mt-4 py-2 rounded-2xl border border-slate-800 w-full  overflow-hidden h-100">
            <img
              alt="Card background"
              className="object-cover rounded-xl w-full h-100 "
              src={"http://localhost:3000/" + post.image}
            />
          </div>
        </>
      )}

      <div className="mt-5 p-3 flex items-center justify-between">
        <button
          className="flex gap-2 hover:text-slate-600 "
          onClick={() => {
            document.getElementById(post._id).classList.toggle("hidden");
          }}
        >
          <MessageSquarePlus />
          Add Comment
        </button>
        <div className="flex gap-3 ">
          <button
            onClick={() => {
              document
                .getElementById("comments-" + post._id)
                .classList.toggle("hidden");
            }}
            className="flex cursor-pointer items-center gap-2 text-slate-400 transition hover:text-violet-400"
          >
            <MessageSquare />
            <span>{post?.comments?.length}</span>
          </button>
          <button
            onClick={() => handelLike(post._id)}
            className="flex cursor-pointer items-center gap-2 text-slate-400 transition hover:text-violet-400"
          >
            {post?.likes?.includes(getLoginInfo().userInfo._id) ? (
              <Heart color="red" fill="red" />
            ) : (
              <Heart color="red" />
            )}

            <span>{post?.likes?.length}</span>
          </button>
        </div>
      </div>
      <form id={post._id} className="hidden my-3">
        <Textarea
          aria-label="Quick project update"
          className=" w-full"
          placeholder="Share a quick project update..."
          onChange={(e) => setCommentVal(e.target.value)}
          value={commentVal}
          validate={(value) => {
            if (value.length < 2) {
              return "Comment Cant be less than 2 charcters";
            }
            if (value.length > 300) {
              return "Comment cant be more than 300 charctere";
            }
            return null;
          }}
        />

        <button
          className="bg-slate-800 w-full border font-semibold border-slate-500 transition  p-4 my-3 rounded-3xl hover:bg-slate-900 hover:border-slate-100"
          type="button"
          onClick={(e) => handelAddComment(e)}
        >
          Add Comment
        </button>
      </form>
      <div
        className={"hidden  flex flex-col gap-2 my-1 "}
        id={"comments-" + post._id}
      >
        {post?.comments?.map((c) => (
          <Comment comment={c} postId={post._id} key={c._id} />
        ))}
      </div>
    </div>
  );
}

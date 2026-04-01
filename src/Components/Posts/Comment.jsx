import { useContext, useState } from "react";
import { AuthContext } from "../AuthContext/AuthContext";
import { Textarea } from "@heroui/react";
import { Check, Settings, Trash } from "lucide-react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/react";

export default function Comment({ comment, postId }) {
  const [commentState, setcommentState] = useState(false);
  const Navigate = useNavigate();
  const { getLoginInfo, logout } = useContext(AuthContext);
  const { userInfo, accessToken } = getLoginInfo();
  const [commentText, setCommentText] = useState(comment.text);
  const CommentOwner = userInfo._id === comment.user._id;
  const handelUpdateComment = async (postId, commentId) => {
    try {
      console.log(postId, commentId);

      const response = await fetch(
        `http://localhost:3000/post/update-comment/${postId}/${commentId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: accessToken,
          },
          body: JSON.stringify({ text: commentText }),
        },
      );
      const data = await response.json();
      if (data.message === "jwt expired") {
        toast.error("some thing went wrong Please Log in Again");
        logout();
      } else {
        toast.success("Comment updated successfuly");
      }
    } catch (error) {
      toast.error("some thing went wrong");

      console.log(error);
    } finally {
      setcommentState(false);
    }
  };
  const handeleDeleteComment = async (postId, commentId) => {
    try {
      const response = await fetch(
        `http://localhost:3000/post/delete-comment/${postId}/${commentId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: accessToken,
          },
        },
      );
      const data = await response.json();
      if (data.message === "jwt expired") {
        toast.error("some thing went wrong Please Log in Again");
        logout();
      } else {
        toast.success("Comment updated successfuly");
      }
    } catch (error) {
      toast.error("something went Wrong");
    }
  };
  return (
    <>
      <div
        id={comment._id}
        className="flex gap-3 bg-slate-800 p-3  rounded-2xl hover:bg-[#222]"
      >
        <img
          src={"http://localhost:3000/" + comment?.user?.profile_pic}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-semibold text-slate-100">
              {comment.user.userName}
            </h4>
            <span className="text-xs text-gray-400">
              {new Date(comment.createdAt).toLocaleString()}
            </span>
          </div>
          {commentState ? (
            <form className="flex gap-2 my-10 items-center  w-full">
              <Textarea
                aria-label="Quick project update"
                className=""
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Share a quick project update..."
                value={commentText}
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
                className="bg-slate-800 border font-semibold border-slate-500 transition  rounded-2xl p-4 my-3  hover:bg-slate-900 hover:border-slate-100 flex justify-center"
                type="button"
                onClick={() => handelUpdateComment(postId, comment._id)}
              >
                <Check />
              </button>
            </form>
          ) : (
            <p className="text-gray-300 text-sm mt-2 leading-relaxed">
              {comment.text}
            </p>
          )}
        </div>
        <div className="flex flex-col">
          {CommentOwner && (
            <Dropdown>
              <DropdownTrigger>
                <Button variant="shadow">
                  <Settings />
                </Button>
              </DropdownTrigger>
              <DropdownMenu aria-label="Static Actions">
                <DropdownItem onClick={() => setcommentState(true)}>
                  Edit Comment
                </DropdownItem>
                <DropdownItem
                  className="text-danger"
                  onClick={() => handeleDeleteComment(postId, comment._id)}
                  color="danger"
                >
                  Delete Comment
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          )}
        </div>
      </div>
    </>
  );
}

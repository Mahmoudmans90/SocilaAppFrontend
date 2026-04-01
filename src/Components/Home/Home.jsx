import React, { useContext } from "react";
import { Form, Input, Button, Textarea } from "@heroui/react";
import { AuthContext } from "../AuthContext/AuthContext";
import { CallGetAllpostsApi } from "../Apis/getAllPostsApi";
import { useQuery } from "@tanstack/react-query";
import DialogDemo from "../Componsnts/DialogDemo";
import CallGetUserpostsApi from "../Apis/CallGetUserpostsApi";
import Post from "../Posts/post";

export default function Home() {
  const { IsloggedIn, getLoginInfo } = useContext(AuthContext);

  const { data, isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: () =>
      CallGetUserpostsApi(getLoginInfo().accessToken).then((res) => res.posts),
    refetchInterval: 6000,
  });

  return (
    <>
      <section className="py-10 w-full overflow-hidden min-h-screen">
        <DialogDemo />
        {!data?.length && (
          <>
            <div className="h-20 items-center flex justify-center my-5">
              <h1 className=" text-slate-100 bg-slate-800 border-slate-900/50 p-5 rounded rounded-2xl">
                You Dont have Posts yet
              </h1>
            </div>{" "}
            <span className="loader mt-20"></span>
          </>
        )}
        <div className="w-full mb-10 p-10 flex justify-center flex-wrap items-baseline">
          {isLoading ? (
            <>
              <div className="h-screen">
                <span className="loader"></span>
              </div>
            </>
          ) : (
            <>
              <div className="w-full flex items-center justify-center gap-5 flex-wrap">
                {data?.map((post) => (
                  <Post key={post._id} post={post} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}

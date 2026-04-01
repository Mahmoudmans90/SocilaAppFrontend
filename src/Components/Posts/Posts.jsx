import React, { useContext } from "react";
import { Form, Input, Button, Textarea } from "@heroui/react";
import Post from "./post";
import { AuthContext } from "../AuthContext/AuthContext";
import { CallGetAllpostsApi } from "../Apis/getAllPostsApi";
import { useQuery } from "@tanstack/react-query";
import DialogDemo from "../Componsnts/DialogDemo";

export default function Posts() {
  const { IsloggedIn } = useContext(AuthContext);

  const { data, isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: () => CallGetAllpostsApi().then((res) => res.posts),
    refetchInterval: 2000,
  });

  return (
    <>
      <section className="py-10 w-full overflow-hidden">
        <DialogDemo />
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

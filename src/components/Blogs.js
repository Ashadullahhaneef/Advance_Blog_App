import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import Spinner from "./Spinner";
import BlogDetails from "./BlogDetails";

const Blogs = () => {
  //consuming
  const { posts, loading } = useContext(AppContext);

  return (
    <div className="w-11/2 max-w-[670px] py-8 flex flex-col gap-y-7 mt-[64px] mb-[70px]">
      {loading ? (
        <Spinner />
      ) : posts.length === 0 ? (
        <div>
          <p>No Post Found</p>
        </div>
      ) : (
        posts.map((post) => (
          <BlogDetails key={post.id} post={post} />
          /* <div key={post.id}>
            <p className="font-bold font-lg text-red-700">{post.title}</p>
            <p className="text-sm mt-[4px]">
              By <span className="italic">{post.author}</span>on{" "}
              <span className="underline font-bold">{post.category}</span>
            </p>
            <p className="text-md mt-[4px]">Posted on{post.date}</p>
            <p className="text-xs mt-[14px]">{post.content}</p>
            <div className="flex gap-3">
              {post.tags.map((tag, index) => {
                return (
                  <span
                    key={index}
                    className="text-blue-800 underline font-bold text-[8px] mt-[5px]"
                  >{`#${tag}`}</span>
                );
              })}
            </div>
          </div> */
        ))
      )}
    </div>
  );
};

export default Blogs;

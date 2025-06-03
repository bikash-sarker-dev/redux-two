"use client";

import { useGetPostApiQuery } from "@/lib/posts/postsSplitting";
import Link from "next/link";

const PostsPage = () => {
  const { data, isError, isLoading } = useGetPostApiQuery("undefined");

  if (isLoading) {
    return <h2>loading...........</h2>;
  }
  return (
    <div>
      <div className="grid grid-cols-3 gap-4">
        {data.map((post) => (
          <div key={post.id} className="border p-4 rounded-2xl shadow-2xl">
            <h1>{post.title}</h1>
            <p>{post.body}</p>
            <Link className="bg-green-600 p-4 " href={`/posts/${post.id}`}>
              Details port
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostsPage;

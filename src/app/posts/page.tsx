import React from "react";

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

async function getPosts(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json();
}

export default async function PostsPage(): Promise<React.ReactNode> {
  const posts = await getPosts();
  const firstTen = posts.slice(0, 10);

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10">
      
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 border-b border-gray-700 pb-3">
          Posts
        </h1>

        {firstTen.map((post) => (
          <div
            key={post.id}
            className="bg-neutral-900 border border-gray-700 rounded-lg p-6 mb-6 shadow-md hover:shadow-lg transition-all duration-300"
          >
            <h2 className="text-2xl font-semibold mb-3">
              {post.title}
            </h2>

            <p className="text-gray-300 leading-relaxed">
              {post.body}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}

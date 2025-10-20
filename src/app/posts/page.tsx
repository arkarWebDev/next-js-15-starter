import { createPost } from "@/actions/actions";
import { db } from "@/db/drizzle";
import { post } from "@/db/schema";
import Link from "next/link";

export default async function Posts() {
  const posts = await db.select().from(post);

  return (
    <section>
      <h2 className="text-xl font-bold mb-8">All posts</h2>
      <div className="flex flex-col">
        {posts.map((post) => (
          <Link href={`/posts/${post.id}`} key={post.id} className="underline">
            {post.title}
          </Link>
        ))}
      </div>
      <form action={createPost} className="mt-20">
        <input
          type="text"
          name="title"
          placeholder="title"
          className="border p-2 mb-2 w-full"
        />
        <textarea
          name="content"
          className="border p-2 mb-2 w-full"
          placeholder="content"
        />
        <button
          className="w-full bg-black text-white font-medium text-center py-4"
          type="submit"
        >
          Create post
        </button>
      </form>
    </section>
  );
}

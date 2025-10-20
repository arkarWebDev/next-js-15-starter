import { db } from "@/db/drizzle";
import { post } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import React from "react";

async function page({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;
  const data = await db
    .select()
    .from(post)
    .where(eq(post.id, Number(id)));

  if (!data || data.length === 0) {
    return notFound();
  }

  const postData = data[0];

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">
        I am dynamic - {postData.title}
      </h2>
      <p>{postData.content}</p>
    </div>
  );
}

export default page;

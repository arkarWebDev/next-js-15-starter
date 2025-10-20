"use server";

import { db } from "@/db/drizzle";
import { post } from "@/db/schema";
import { revalidatePath } from "next/cache";

export async function createPost(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;

  await db.insert(post).values({
    title,
    content,
  });

  revalidatePath("/");
}

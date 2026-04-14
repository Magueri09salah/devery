// app/admin/actions.js
"use server";

import { sql } from "@/lib/db";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

// ── AUTH ──────────────────────────────────────────────────

export async function login(prevState, formData) {
  const password = formData.get("password");

  if (password !== process.env.ADMIN_PASSWORD) {
    // Return an error object — the login page will display it
    return { error: "Wrong password" };
  }

  // Password matches → set a cookie that proves the user is logged in
  const cookieStore = await cookies();
  cookieStore.set("admin_auth", process.env.ADMIN_PASSWORD, {
    httpOnly: true,          // JS in the browser can't read it
    // secure: true, 
    secure: process.env.NODE_ENV === "production",           // only sent over HTTPS in production
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: "/",
  });

  redirect("/admin");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_auth");
  redirect("/admin/login");
}

// ── PROJECTS CRUD ─────────────────────────────────────────

export async function addProject(formData) {
  const title    = formData.get("title");
  const category = formData.get("category");
  const stack    = formData.get("stack");
  const link    = formData.get("link");
  const year     = formData.get("year");
  const hue      = formData.get("hue") || "#FF5A36";

  // Find the current max position and add 1, so new projects go at the end
  const maxResult = await sql`SELECT COALESCE(MAX(position), 0) AS max FROM projects`;
  const nextPosition = Number(maxResult[0].max) + 1;

  await sql`
    INSERT INTO projects (title, category, stack, link, year, hue, position)
    VALUES (${title}, ${category}, ${stack}, ${link}, ${year}, ${hue}, ${nextPosition})
  `;

  // Tell Next.js: the homepage's data has changed, refetch it next time
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function deleteProject(formData) {
  const id = formData.get("id");
  await sql`DELETE FROM projects WHERE id = ${id}`;
  revalidatePath("/");
  revalidatePath("/admin");
}
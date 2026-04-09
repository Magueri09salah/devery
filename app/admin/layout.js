// app/admin/layout.js
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

export default async function AdminLayout({ children }) {
  // Get the current path from request headers
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") || "";

  // Allow /admin/login through without auth
  if (pathname.endsWith("/admin/login")) {
    return <>{children}</>;
  }

  const cookieStore = await cookies();
  const auth = cookieStore.get("admin_auth");

  if (auth?.value !== process.env.ADMIN_PASSWORD) {
    redirect("/admin/login");
  }

  return <>{children}</>;
}
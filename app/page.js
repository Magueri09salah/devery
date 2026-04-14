import { sql } from "@/lib/db";
import Devery from "@/components/Devery";

export default async function Home() {
  const projects = await sql`
    SELECT id, title, category, stack, link, year, hue, position
    FROM projects
    ORDER BY position ASC
  `;

  return <Devery projects={projects} />;
}
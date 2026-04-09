// devery/lib/db.js
import { neon } from "@neondatabase/serverless";

// `sql` is a tagged template function. You write SQL with it like this:
//   const rows = await sql`SELECT * FROM projects`;
// It safely escapes any values you interpolate, so SQL injection is impossible.
export const sql = neon(process.env.DATABASE_URL);
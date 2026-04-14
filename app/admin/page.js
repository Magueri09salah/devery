// app/admin/page.js
import { sql } from "@/lib/db";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { addProject, deleteProject, logout } from "./actions";

export default async function AdminPage() {
  // ── Auth guard ────────────────────────────────────
  const cookieStore = await cookies();
  const auth = cookieStore.get("admin_auth");
  if (auth?.value !== process.env.ADMIN_PASSWORD) {
    redirect("/admin/login");
  }

  // ── Fetch projects ────────────────────────────────
  const projects = await sql`
    SELECT id, title, category, stack, year, hue, position, link
    FROM projects
    ORDER BY position ASC
  `;

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#F3EFE6",
        color: "#0E0E10",
        padding: "40px 28px",
        fontFamily: "'JetBrains Mono', monospace",
        maxWidth: 1100,
        margin: "0 auto",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 40,
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div>
          <div style={{ fontSize: 10, color: "#FF5A36", letterSpacing: "0.1em" }}>
            ◆ DEVERY / ADMIN
          </div>
          <h1
            style={{
              fontSize: 42,
              fontFamily: "sans-serif",
              fontWeight: 800,
              marginTop: 8,
              letterSpacing: "-0.02em",
            }}
          >
            Project manager
          </h1>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <a href="/" style={pillStyle("outline")}>← VIEW SITE</a>
          <form action={logout}>
            <button type="submit" style={pillStyle("solid")}>LOG OUT</button>
          </form>
        </div>
      </div>

      {/* Add form */}
      <section
        style={{
          border: "1.5px solid #0E0E10",
          borderRadius: 18,
          padding: 28,
          marginBottom: 40,
        }}
      >
        <div style={{ fontSize: 10, color: "#FF5A36", letterSpacing: "0.1em", marginBottom: 10 }}>
          ◆ ADD A NEW PROJECT
        </div>

        <form action={addProject} style={{ display: "grid", gap: 12 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <input name="title" placeholder="Title" required style={inputStyle} />
            <input name="year" placeholder="Year (e.g. '26)" required style={inputStyle} />
          </div>
          <input name="category" placeholder="Category (e.g. Mobile App · Fintech)" required style={inputStyle} />
          <input name="stack" placeholder="Stack (e.g. Flutter · Node)" required style={inputStyle} />
          <input name="link" placeholder="Link (e.g. https://example.com)" style={inputStyle} />

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <label style={{ fontSize: 11 }}>Accent color:</label>
            <input name="hue" type="color" defaultValue="#FF5A36" style={{ width: 44, height: 36, border: "none", background: "none", cursor: "pointer" }} />
          </div>

          <button type="submit" style={{ ...pillStyle("solid"), marginTop: 8, alignSelf: "start" }}>
            + ADD PROJECT
          </button>
        </form>
      </section>

      {/* Project list */}
      <section>
        <div style={{ fontSize: 10, color: "#FF5A36", letterSpacing: "0.1em", marginBottom: 16 }}>
          ◆ {projects.length} PROJECT{projects.length !== 1 && "S"}
        </div>

        {projects.map((p) => (
          <div
            key={p.id}
            style={{
              display: "grid",
              gridTemplateColumns: "auto 1fr auto",
              gap: 20,
              alignItems: "center",
              padding: "18px 0",
              borderTop: "1px solid rgba(14,14,16,0.2)",
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                background: p.hue,
                border: "1.5px solid #0E0E10",
                flexShrink: 0,
              }}
            />
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, fontFamily: "sans-serif" }}>
                {p.title}
              </div>
              <div style={{ fontSize: 11, color: "#6E6A62", marginTop: 4 }}>
                {p.category} · {p.stack} · {p.year}
              </div>
            </div>

            <form action={deleteProject}>
              <input type="hidden" name="id" value={p.id} />
              <button type="submit" style={pillStyle("danger")}>
                DELETE
              </button>
            </form>
          </div>
        ))}
      </section>
    </main>
  );
}

// ── Little style helpers ──────────────────────────────
const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  border: "1.5px solid #0E0E10",
  borderRadius: 10,
  fontFamily: "inherit",
  fontSize: 13,
  background: "#F3EFE6",
  outline: "none",
};

function pillStyle(kind) {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "11px 18px",
    borderRadius: 999,
    fontFamily: "inherit",
    fontSize: 10,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    cursor: "pointer",
    textDecoration: "none",
    border: "1.5px solid #0E0E10",
    fontWeight: 700,
  };
  if (kind === "solid") return { ...base, background: "#0E0E10", color: "#F3EFE6" };
  if (kind === "outline") return { ...base, background: "transparent", color: "#0E0E10" };
  if (kind === "danger") return { ...base, background: "transparent", color: "#FF5A36", borderColor: "#FF5A36" };
}
// app/admin/login/page.js
"use client";

import { useActionState } from "react";
import { login } from "../actions";

const initialState = { error: null };

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#F3EFE6",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      <form
        action={formAction}
        style={{
          background: "#0E0E10",
          color: "#F3EFE6",
          padding: "40px 36px",
          borderRadius: 18,
          width: "100%",
          maxWidth: 400,
          boxShadow: "8px 8px 0 #FF5A36",
        }}
      >
        <div style={{ fontSize: 11, color: "#FF5A36", letterSpacing: "0.1em", marginBottom: 12 }}>
          ◆ DEVERY / ADMIN
        </div>
        <h1 style={{ fontSize: 28, marginBottom: 28, fontFamily: "sans-serif" }}>
          Enter password
        </h1>

        <input
          name="password"
          type="password"
          placeholder="••••••••••••"
          autoFocus
          required
          disabled={pending}
          style={{
            width: "100%",
            padding: "14px 16px",
            background: "transparent",
            border: "1.5px solid #F3EFE6",
            borderRadius: 999,
            color: "#F3EFE6",
            fontFamily: "inherit",
            fontSize: 13,
            marginBottom: 12,
            outline: "none",
          }}
        />

        {state?.error && (
          <div
            style={{
              color: "#FF5A36",
              fontSize: 11,
              marginBottom: 12,
              padding: "8px 14px",
              border: "1px solid #FF5A36",
              borderRadius: 8,
            }}
          >
            ✗ {state.error}
          </div>
        )}

        <button
          type="submit"
          disabled={pending}
          style={{
            width: "100%",
            padding: "14px 16px",
            background: "#FF5A36",
            border: "1.5px solid #FF5A36",
            borderRadius: 999,
            color: "#0E0E10",
            fontFamily: "inherit",
            fontSize: 11,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            cursor: pending ? "wait" : "pointer",
            fontWeight: 700,
            opacity: pending ? 0.6 : 1,
          }}
        >
          {pending ? "UNLOCKING…" : "UNLOCK →"}
        </button>
      </form>
    </main>
  );
}
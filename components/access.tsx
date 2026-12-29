"use client";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { client } from "@/lib/client";
import { credentials, workspaceName } from "@/lib/validation";
import { Button } from "./ui/button";
export function Access({ google, signIn = false }: { google: boolean; signIn?: boolean }) {
  const [join, setJoin] = useState(!signIn),
    [visible, show] = useState(false),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = credentials.safeParse(fields);
    const name = workspaceName.safeParse(fields.name);
    if (!parsed.success || (join && !name.success)) {
      setMessage("Check your details and use at least 12 characters for your password.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const data = { ...parsed.data, callbackURL: "/workspaces" };
      const result = join
        ? await client.signUp.email({ ...data, name: name.data ?? "" })
        : await client.signIn.email(data);
      if (result.error) setMessage(result.error.message ?? "Couldn’t sign in. Check your details.");
      else if (join && !result.data.token) setMessage("Check your email to verify your account.");
      else window.location.assign("/workspaces");
    } catch {
      setMessage("Couldn’t reach the server. Try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="form-wrap">
      <h1>{join ? "Create your account" : "Welcome back"}</h1>
      <p>
        {join ? "Set up a workspace for your support team." : "Sign in to manage your workspaces."}
      </p>
      {google && (
        <>
          <Button
            variant="outline"
            className="w-full"
            type="button"
            disabled={busy}
            onClick={async () => {
              try {
                const r = await client.signIn.social({
                  provider: "google",
                  callbackURL: "/workspaces",
                });
                if (r.error) setMessage("Google sign-in failed.");
              } catch {
                setMessage("Couldn’t connect to Google.");
              }
            }}
          >
            Continue with Google
          </Button>
          <p className="divider">or use email</p>
        </>
      )}
      <form onSubmit={submit}>
        {join && (
          <label>
            Full name
            <input
              name="name"
              autoComplete="name"
              required
              maxLength={60}
              placeholder="Your full name"
            />
          </label>
        )}
        <label>
          Work email
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@company.com"
          />
        </label>
        <div>
          <label htmlFor="password">Password</label>
          <div className="password">
            <input
              id="password"
              name="password"
              type={visible ? "text" : "password"}
              autoComplete={join ? "new-password" : "current-password"}
              minLength={12}
              maxLength={128}
              required
              placeholder={join ? "At least 12 characters" : "Enter your password"}
            />
            <button
              type="button"
              aria-label={visible ? "Hide password" : "Show password"}
              onClick={() => show(!visible)}
            >
              {visible ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>
        <Button type="submit" disabled={busy}>
          {busy ? "Please wait…" : join ? "Create account" : "Sign in"}
          <ArrowRight size={18} />
        </Button>
      </form>
      <p role="status">{message}</p>
      <p className="switch">
        {join ? "Already have an account?" : "New here?"}{" "}
        <button
          type="button"
          onClick={() => {
            setJoin(!join);
            setMessage("");
            show(false);
          }}
        >
          {join ? "Sign in" : "Create account"}
        </button>
      </p>
    </div>
  );
}

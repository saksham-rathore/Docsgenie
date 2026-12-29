"use client";
import { Building2, LogOut, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { client } from "@/lib/client";
import { canEdit, workspaceName } from "@/lib/validation";
import { save } from "./actions";

type Entry = { id: string; name: string; role: string };
export function WorkspacePanel({
  list,
  current,
  description,
  allowInvite,
  invitation,
}: {
  list: Entry[];
  current?: Entry;
  description: string;
  allowInvite: boolean;
  invitation?: string;
}) {
  const router = useRouter();
  const [creating, setCreating] = useState(!current),
    [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false);
  function open(id: string) {
    setCreating(false);
    setMessage("");
    router.push(`/workspaces?id=${encodeURIComponent(id)}`);
  }
  async function run(fn: () => Promise<void>) {
    setBusy(true);
    setMessage("");
    try {
      await fn();
    } catch {
      setMessage("Couldn’t complete this request. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="workspace">
      <nav>
        <strong>Workspaces</strong>
        {list.map((w) => (
          <button
            type="button"
            key={w.id}
            aria-current={!creating && current?.id === w.id ? "page" : undefined}
            onClick={() => open(w.id)}
          >
            <Building2 size={17} />
            {w.name}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            setCreating(true);
            setMessage("");
          }}
        >
          <Plus size={17} />
          New workspace
        </button>
        <button
          type="button"
          onClick={() =>
            run(async () => {
              const result = await client.signOut();
              if (result.error) throw Error();
              window.location.assign("/account");
            })
          }
        >
          <LogOut size={17} />
          Sign out
        </button>
      </nav>
      <section className="panel">
        {invitation && (
          <Button
            type="button"
            disabled={busy}
            onClick={() =>
              run(async () => {
                const result = await client.organization.acceptInvitation({
                  invitationId: invitation,
                });
                if (result.error) throw Error();
                open(result.data.invitation.organizationId);
              })
            }
          >
            Accept workspace invitation
          </Button>
        )}
        {creating || !current ? (
          <>
            <h1>Create a workspace</h1>
            <p>Give your team a shared home for customer support.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const name = workspaceName.safeParse(new FormData(e.currentTarget).get("name"));
                if (!name.success) {
                  setMessage("Enter a workspace name.");
                  return;
                }
                run(async () => {
                  const result = await client.organization.create({
                    name: name.data,
                    slug: crypto.randomUUID(),
                  });
                  if (result.error) {
                    setMessage(result.error.message ?? "Couldn’t create workspace.");
                    return;
                  }
                  open(result.data.id);
                });
              }}
            >
              <label>
                Workspace name
                <input name="name" required maxLength={60} placeholder="Your team or company" />
              </label>
              <Button disabled={busy} type="submit">
                Create workspace
              </Button>
            </form>
          </>
        ) : (
          <>
            <h1>{current.name}</h1>
            <p>
              Workspace settings · <strong>{current.role}</strong>
            </p>
            {canEdit(current.role) ? (
              <>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const value = new FormData(e.currentTarget).get("description");
                    run(async () => {
                      if (typeof value !== "string" || !(await save(current.id, value)))
                        throw Error();
                      router.refresh();
                      setMessage("Changes saved.");
                    });
                  }}
                >
                  <label>
                    Team description
                    <textarea
                      name="description"
                      defaultValue={description}
                      maxLength={240}
                      placeholder="What does your team help with?"
                    />
                  </label>
                  <Button disabled={busy}>Save changes</Button>
                </form>
                {allowInvite && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const data = z
                        .object({ email: z.email(), role: z.enum(["admin", "member"]) })
                        .parse(Object.fromEntries(new FormData(e.currentTarget)));
                      run(async () => {
                        const r = await client.organization.inviteMember({
                          ...data,
                          organizationId: current.id,
                        });
                        if (r.error) throw Error();
                        setMessage("Invitation sent.");
                      });
                    }}
                  >
                    <label>
                      Invite by email
                      <input name="email" type="email" required />
                    </label>
                    <label>
                      Role
                      <select name="role">
                        <option value="member">Member</option>
                        <option value="admin">Admin</option>
                      </select>
                    </label>
                    <Button disabled={busy}>Send invitation</Button>
                  </form>
                )}
              </>
            ) : (
              <p>{description || "No team description yet."}</p>
            )}
          </>
        )}
        <p role="status">{busy ? "Working…" : message}</p>
      </section>
    </div>
  );
}

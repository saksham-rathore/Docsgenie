import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { Brand } from "@/components/brand";
import { appName, auth, mailEnabled } from "@/lib/auth";
import { workspaceId } from "@/lib/validation";
import { listWorkspaces, workspace } from "@/lib/workspaces";
import { WorkspacePanel } from "./panel";
export default async function Workspaces({
  searchParams,
}: {
  searchParams: Promise<{ id?: string; invite?: string }>;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/");
  const { id, invite } = await searchParams;
  const list = await listWorkspaces(session.user.id);
  const current = id === undefined ? list[0] : list.find((w) => w.id === id);
  if (id !== undefined && !current) notFound();
  const detail = current ? await workspace(session.user.id, current.id) : null;
  if (current && !detail) notFound();
  return (
    <main className="dashboard">
      <header>
        <Brand name={appName} />
        <span>{session.user.email}</span>
      </header>
      <WorkspacePanel
        key={current?.id ?? "new"}
        list={list}
        current={current}
        description={detail?.description ?? ""}
        allowInvite={mailEnabled}
        invitation={workspaceId.safeParse(invite).data}
      />
    </main>
  );
}

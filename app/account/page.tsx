import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Access } from "@/components/access";
import { Brand } from "@/components/brand";
import { Sky } from "@/components/sky";
import { appName, auth, googleEnabled } from "@/lib/auth";
export default async function Account({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>;
}) {
  if (await auth.api.getSession({ headers: await headers() })) redirect("/workspaces");
  return (
    <main className="entry">
      <section className="access">
        <Brand name={appName} />
        <Access signIn={(await searchParams).mode === "login"} google={googleEnabled} />
      </section>
      <Sky />
    </main>
  );
}

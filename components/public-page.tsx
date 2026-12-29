import { headers } from "next/headers";
import { appName, auth } from "@/lib/auth";
import { Site } from "./site";
import "./site.css";
import "./workflow.css";
export async function PublicPage({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() });
  return (
    <Site name={appName} signed={!!session}>
      {children}
    </Site>
  );
}

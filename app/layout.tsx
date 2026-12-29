import "@fontsource-variable/newsreader/wght-italic.css";
import "@fontsource-variable/inter";
import "./globals.css";
import { cookies } from "next/headers";
import { appName } from "@/lib/auth";
export const metadata = { title: appName };
export default async function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme={(await cookies()).get("appearance")?.value === "dark" ? "dark" : "light"}
    >
      <body>{children}</body>
    </html>
  );
}

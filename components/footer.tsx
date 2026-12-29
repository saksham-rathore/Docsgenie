"use client";
import { ArrowUp, BookOpen, Columns3, MessageCircle, Moon, Play, Sun } from "lucide-react";
import Link from "next/link";
import { Mark } from "./brand";
import "./footer.css";

const columns = [
  [
    "Product",
    [
      ["Overview", "/"],
      ["Product tour", "/#tour"],
      ["Agent tools", "/#features"],
      ["Channel previews", "/#channels"],
      ["Security", "/#security"],
    ],
  ],
  [
    "Solutions",
    [
      ["Customer support", "/#support"],
      ["Sales assistance", "/#sales"],
      ["Product guidance", "/#guidance"],
    ],
  ],
  [
    "Resources",
    [
      ["How it works", "/#tour"],
      ["Pricing", "/pricing"],
      ["Compare plans", "/pricing#compare"],
      ["Common questions", "/pricing#faq"],
    ],
  ],
  [
    "Workspace",
    [
      ["Create account", "/account"],
      ["Sign in", "/account?mode=login"],
      ["Workspace settings", "/workspaces"],
    ],
  ],
] as const;
function setTheme(value: "dark" | "light") {
  document.documentElement.dataset.theme = value;
  // biome-ignore lint/suspicious/noDocumentCookie: Only the two fixed theme names can be written, including in non-secure local development.
  document.cookie = `appearance=${value}; Path=/; Max-Age=31536000; SameSite=Lax`;
}
export function Footer({ name }: { name: string }) {
  return (
    <footer id="footer">
      <div className="frame">
        <div className="directory">
          {columns.map(([title, links]) => (
            <div key={title}>
              <strong>{title}</strong>
              {links.map(([label, href]) => (
                <Link key={label} href={href}>
                  {label}
                </Link>
              ))}
            </div>
          ))}
          <div className="shortcuts">
            <strong>Explore previews</strong>
            <div>
              <Link href="/#tour" aria-label="Watch the tour">
                <Play />
              </Link>
              <Link href="/#features" aria-label="Explore features">
                <Columns3 />
              </Link>
              <Link href="/#channels" aria-label="Explore chat layouts">
                <MessageCircle />
              </Link>
              <Link href="/pricing#faq" aria-label="Read pricing FAQs">
                <BookOpen />
              </Link>
            </div>
          </div>
          <div className="appearance">
            <strong>Appearance</strong>
            <div>
              <button type="button" aria-label="Light mode" onClick={() => setTheme("light")}>
                <Sun />
                Light
              </button>
              <button type="button" aria-label="Dark mode" onClick={() => setTheme("dark")}>
                <Moon />
                Dark
              </button>
            </div>
          </div>
        </div>
        <div className="signature" aria-hidden="true">
          <Mark />
          <svg viewBox="0 0 1000 230" aria-hidden="true">
            <text x="0" y="184" textLength="978" lengthAdjust="spacingAndGlyphs">
              {name}
            </text>
          </svg>
        </div>
      </div>
      <div className="colophon">
        <div className="frame">
          <span>
            © {new Date().getFullYear()} {name}
          </span>
          <a href="#top">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}

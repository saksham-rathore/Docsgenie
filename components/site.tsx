"use client";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { DropdownMenu as MenuRoot } from "radix-ui";
import { useState } from "react";
import { Brand } from "./brand";
import { Footer } from "./footer";

const groups = [
  {
    title: "Product",
    links: [
      ["Product tour", "/#tour"],
      ["Agent tools", "/#features"],
      ["Channel previews", "/#channels"],
      ["Workspace security", "/#security"],
    ],
  },
  {
    title: "Solutions",
    links: [
      ["All use cases", "/#solutions"],
      ["Customer support", "/#support"],
      ["Sales", "/#sales"],
      ["Product guidance", "/#guidance"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["How it works", "/#tour"],
      ["Compare plans", "/pricing#compare"],
      ["FAQs", "/pricing#faq"],
    ],
  },
];
export function Site({
  name,
  children,
  signed,
}: {
  name: string;
  children: React.ReactNode;
  signed: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="site" id="top">
      <div className="bar">
        <div className="frame top">
          <Brand name={name} />
          <div className="links">
            {groups.map((g) => (
              <MenuRoot.Root key={g.title} modal={false}>
                <MenuRoot.Trigger>
                  {g.title}
                  <ChevronDown size={14} />
                </MenuRoot.Trigger>
                <MenuRoot.Content align="start" sideOffset={13} className="drop">
                  {g.links.map(([title, url]) => (
                    <MenuRoot.Item key={title} asChild>
                      <Link href={url}>
                        {title}
                        <ArrowUpRight size={14} />
                      </Link>
                    </MenuRoot.Item>
                  ))}
                </MenuRoot.Content>
              </MenuRoot.Root>
            ))}
            <Link href="/pricing">Pricing</Link>
          </div>
          <div className="tools">
            {!signed && (
              <Link className="login" href="/account?mode=login">
                Sign in
              </Link>
            )}
            <Link className="cta" href={signed ? "/workspaces" : "/account"}>
              {signed ? "Workspace" : "Get started"}
            </Link>
            <button
              type="button"
              className="mobile"
              aria-label="Navigation"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <div className="drawer">
            {[
              ["Product", "/#features"],
              ["Solutions", "/#solutions"],
              ["How it works", "/#tour"],
              ["Channel previews", "/#channels"],
              ["Pricing", "/pricing"],
              ["Sign in", "/account?mode=login"],
            ].map(([title, url]) => (
              <Link href={url} key={title} onClick={() => setOpen(false)}>
                {title}
                <ArrowUpRight size={16} />
              </Link>
            ))}
          </div>
        )}
      </div>
      {children}
      <Footer name={name} />
    </div>
  );
}

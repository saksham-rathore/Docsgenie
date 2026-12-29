"use client";
import {
  ArrowDownRight,
  ArrowUpRight,
  Compass,
  CornerDownRight,
  Headset,
  MousePointer2,
  ShoppingBag,
} from "lucide-react";
import { useState } from "react";
import { Block } from "./block";
import { ShowDemo } from "./demo";
import "./roles.css";

const roles = [
  {
    id: "support",
    title: "Customer support",
    icon: Headset,
    tone: "coral",
    summary: "Trace an order and explain the next step.",
    question: "Can I return a gift?",
    reply: "Yes. Bring your gift receipt to any store within 30 days.",
    source: "Returns guide",
  },
  {
    id: "sales",
    title: "Sales assistance",
    icon: ShoppingBag,
    tone: "blue",
    summary: "Match a buyer’s needs to a plan.",
    question: "We need three agents. Which plan fits?",
    reply: "Growth covers three agents and 5,000 message credits a month.",
    source: "Plan comparison",
  },
  {
    id: "guidance",
    title: "Product guidance",
    icon: Compass,
    tone: "sun",
    summary: "Walk someone through a new feature.",
    question: "Where can I invite my team?",
    reply: "Open Workspace settings, add a work email and choose a role.",
    source: "Team handbook",
  },
] as const;

export function Roles() {
  const [active, setActive] = useState<string | null>(null);
  return (
    <section id="solutions" className="frame roles">
      <div className="roles-heading">
        <div>
          <small className="folio">
            <ArrowDownRight size={16} />
            Use cases
          </small>
          <h2>
            One agent. <em>Three jobs.</em>
          </h2>
        </div>
        <span>
          <MousePointer2 size={16} />
          Select a cube to see an example
        </span>
      </div>
      <div className="role-strip">
        {roles.map(({ id, title, icon: Icon, tone, summary, question, reply, source }, i) => {
          const open = active === id;
          return (
            <div key={id} id={id} className={`role ${tone}`}>
              <button
                type="button"
                className="role-plate"
                aria-expanded={open}
                aria-describedby={open ? `${id}-exchange` : undefined}
                aria-label={`Preview ${title.toLowerCase()}`}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setActive(id);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse")
                    setActive((current) => (current === id ? null : current));
                }}
                onClick={(e) => {
                  if (e.detail === 0 || !window.matchMedia("(hover:hover)").matches)
                    setActive(open ? null : id);
                  else setActive(id);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setActive(null);
                }}
                onBlur={() => setActive((current) => (current === id ? null : current))}
              >
                <span className="plate-id">FIG. 0{i + 1}</span>
                <span className="plane" aria-hidden="true">
                  <Block tone={tone} icon={Icon} />
                </span>
                {open && (
                  <span id={`${id}-exchange`} className="exchange">
                    <span className="inquiry">{question}</span>
                    <span className="response">
                      <Icon size={20} />
                      {reply}
                      <span>
                        <CornerDownRight size={13} />
                        {source}
                      </span>
                    </span>
                  </span>
                )}
              </button>
              <ShowDemo index={i}>
                <strong>
                  {title} <ArrowUpRight size={19} />
                </strong>
                <small>{summary}</small>
              </ShowDemo>
            </div>
          );
        })}
      </div>
    </section>
  );
}

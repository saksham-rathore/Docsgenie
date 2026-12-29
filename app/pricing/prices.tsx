"use client";
import { ArrowUpRight, Bot, Coins, Database, Layers, ShieldCheck, Users } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { plans } from "@/lib/plans";
import "./pricing.css";

const purposes = {
  Free: "Try one agent with a small collection of answers.",
  Starter: "Give a growing support team room for more questions.",
  Growth: "Run separate agents for support, sales, and onboarding.",
  Scale: "Manage a larger help library across multiple products.",
};
export function Prices() {
  const [yearly, set] = useState(false);
  return (
    <main className="frame pricing">
      <div className="pad price-heading">
        <div>
          <h1>Pricing</h1>
          <p>Plan preview. Paid subscriptions aren’t available yet.</p>
        </div>
        <div className="billing-mode">
          <button
            type="button"
            className="period"
            aria-label="Monthly Yearly"
            aria-pressed={yearly}
            onClick={() => set(!yearly)}
          >
            <span>Monthly</span>
            <i />
            <span>Yearly</span>
          </button>
          <small>{yearly ? "Estimated total · 12 months" : "USD"}</small>
        </div>
      </div>
      <div className="plans">
        {plans.map((p) => (
          <article key={p.name}>
            <div className="plan-intro">
              <h3>
                {p.name}
                {p.name === "Starter" && <span>Small teams</span>}
              </h3>
              <div className="price-amount">
                <strong>${p.price * (yearly ? 12 : 1)}</strong>
                <span>/ {yearly ? "year" : "month"}</span>
              </div>
              <p>{purposes[p.name]}</p>
              <div className="credit-line">
                <Coins />
                {p.credits.toLocaleString("en-US")} message credits / month
              </div>
              <Link className={p.name === "Starter" ? "cta" : "cta alt"} href="/account">
                Start free
              </Link>
            </div>
            <div className="plan-details">
              <small>Workspace includes</small>
              <div>
                <Bot />
                {p.agents} {p.agents === 1 ? "agent" : "agents"}
              </div>
              <div>
                <Database />
                {p.mb} MB of training data
              </div>
              <div>
                <Users />
                Owner, admin and member roles
              </div>
              <div>
                <ShieldCheck />
                Workspace access controls
              </div>
              <Link href="#compare">
                <Layers />
                Compare limits
                <ArrowUpRight />
              </Link>
            </div>
          </article>
        ))}
      </div>
      <div className="pad" id="compare">
        <h2>Compare plans</h2>
        <div className="compare">
          <table>
            <thead>
              <tr>
                <th>Per workspace</th>
                {plans.map((p) => (
                  <th key={p.name}>{p.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(["credits", "agents", "mb"] as const).map((key, i) => (
                <tr key={key}>
                  <th>{["Monthly credits", "Agents", "Data (MB)"][i]}</th>
                  {plans.map((p) => (
                    <td key={p.name}>{p[key].toLocaleString("en-US")}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="pad" id="faq">
        <h2>Common questions</h2>
        <details>
          <summary>Can I start without a card?</summary>
          <p>Yes. You can create a workspace without entering any payment details.</p>
        </details>
        <details>
          <summary>How will credits work?</summary>
          <p>
            Each agent reply will use credits based on the model you choose. Plan credits will
            refresh monthly.
          </p>
        </details>
        <details>
          <summary>Can I upgrade today?</summary>
          <p>Paid plans are in preview. Creating a workspace won’t start a subscription.</p>
        </details>
      </div>
    </main>
  );
}

import {
  ArrowDownRight,
  ArrowRight,
  Asterisk,
  BookOpen,
  Database,
  FileText,
  KeyRound,
  MessageSquare,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { Block } from "@/components/block";
import { ChannelShowcase } from "@/components/channel-showcase";
import { Demo, QuickHelp, ShowDemo } from "@/components/demo";
import { PublicPage } from "@/components/public-page";
import { Roles } from "@/components/roles";
import { Features, Tour } from "@/components/tour";

function Start() {
  return (
    <Link className="cta" href="/account">
      Get started free
      <ArrowRight size={17} />
    </Link>
  );
}
export default function Home() {
  return (
    <PublicPage>
      <main>
        <section className="frame hero">
          <div className="intro">
            <div className="kicker">
              <Asterisk size={25} strokeWidth={3} /> AI support agents
            </div>
            <h1>
              Your docs.
              <br />
              <em>Real answers.</em>
            </h1>
            <p>
              Give customers an AI agent that knows your guides, checks their orders, and brings in
              a human when they need one.
            </p>
            <div className="actions">
              <Start />
              <ShowDemo />
            </div>
          </div>
          <a className="explore" href="#solutions">
            <ArrowDownRight size={17} />
            Explore use cases
          </a>
          <div className="stage">
            <div className="diagram" aria-hidden="true">
              <Block icon={FileText} tone="sun" />
              <Block icon={MessagesSquare} tone="coral" />
            </div>
            <Demo animate />
          </div>
        </section>
        <Roles />
        <div className="breakline" />
        <section className="night">
          <div className="frame pad">
            <div className="statement">
              <h2>
                A good answer is just the start.{" "}
                <em>Help customers get things done, even when they need a human.</em>
              </h2>
              <div className="network">
                <div>
                  <Block tone="sun" icon={Sparkles} />
                </div>
                <BookOpen />
                <Users />
                <Zap />
                <MessageSquare />
              </div>
            </div>
            <div className="columns">
              <div>
                <BookOpen />
                <h3>Answer from your docs</h3>
                <p>Give customers a direct answer and a source they can check.</p>
              </div>
              <div>
                <Zap />
                <h3>Take the next step</h3>
                <p>Look up an order or ask for confirmation before making a change.</p>
              </div>
              <div>
                <Users />
                <h3>Bring in a person</h3>
                <p>Pass the conversation along so customers only explain things once.</p>
              </div>
            </div>
          </div>
        </section>
        <div className="breakline" />
        <Tour />
        <div className="breakline" />
        <Features />
        <div className="breakline" />
        <ChannelShowcase />
        <section className="night" id="security">
          <div className="frame pad">
            <small>Access controls</small>
            <h2>Inside your workspace</h2>
            <div className="columns">
              <div>
                <ShieldCheck />
                <h3>Membership checks</h3>
                <p>We check membership on the server before opening workspace settings.</p>
              </div>
              <div>
                <KeyRound />
                <h3>Role permissions</h3>
                <p>Owners and admins can edit the team description. Members can read it.</p>
              </div>
              <div>
                <Database />
                <h3>Database isolation</h3>
                <p>Row-level policies restrict access to each workspace’s profile.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="frame pad ending">
          <h2>
            Give your team a home
            <br />
            for customer support.
          </h2>
          <Start />
        </section>
      </main>
      <QuickHelp />
    </PublicPage>
  );
}

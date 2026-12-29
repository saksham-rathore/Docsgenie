"use client";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  ChartColumn,
  Check,
  CornerDownRight,
  FileText,
  FlaskConical,
  Inbox,
  MessageCircle,
  MessagesSquare,
  MousePointer2,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import "./features.css";
import { usePreview } from "./use-preview";

const steps = [
  ["Build", "Connect the shipping policy to your agent."],
  ["Test", "Check the answer against its source."],
  ["Deploy", "Preview the widget on your storefront."],
  ["Optimize", "Turn a missed question into a new answer."],
] as const;

function Scenario({ step }: { step: number }) {
  switch (step) {
    case 0:
      return (
        <>
          <div className="source-file">
            <FileText />
            <span>
              Shipping policy.pdf<small>Orders ship Monday to Friday.</small>
            </span>
            <Check />
          </div>
          <div className="flow-line">
            <ArrowDown size={17} />
          </div>
          <div className="agent-chip">
            <Sparkles size={19} />
            Support agent
          </div>
          <div className="flow-status">
            <Check />
            Source connected
          </div>
        </>
      );
    case 1:
      return (
        <>
          <div className="bubble">Do you ship on Saturdays?</div>
          <div className="source-match">
            <Search size={16} />
            Shipping policy.pdf
          </div>
          <div className="agent-copy">
            <Sparkles />
            We ship Monday to Friday. Weekend orders go out on Monday.
          </div>
          <div className="flow-status">
            <Check />
            Answer checked
          </div>
        </>
      );
    case 2:
      return (
        <>
          <div className="browser-bar">
            <i />
            <i />
            <i />
            <span>Storefront</span>
          </div>
          <div className="storefront">
            <div className="product-photo">
              <BookOpen size={48} />
            </div>
            <div>
              <b>Field journal</b>
              <i />
              <i />
            </div>
          </div>
          <div className="widget-card">
            <b>
              <Sparkles size={16} />
              Support agent
            </b>
            Orders ship Monday to Friday. Can I help you track yours?
          </div>
          <div className="launcher">
            <MessagesSquare size={19} />
          </div>
        </>
      );
    default:
      return (
        <>
          <div className="missed">
            <Inbox size={15} />
            Unanswered question
          </div>
          <div className="bubble">Do you offer next-day delivery?</div>
          <div className="agent-copy">
            <Plus />
            Add to shipping FAQ
          </div>
          <div className="faq-answer">Yes, for orders placed before noon.</div>
          <div className="flow-status">
            <Check />
            New answer saved
          </div>
        </>
      );
  }
}

export function Tour() {
  const [active, set] = useState(0);
  const [pass, repeat] = useState(0);
  const [complete, done] = useState(false);
  const playback = usePreview();
  function selectStep(index: number) {
    set(index);
    repeat((n) => n + 1);
    done(false);
    playback.setPaused(false);
  }
  function next() {
    if (active === steps.length - 1) done(true);
    else set(active + 1);
  }
  const [title, text] = steps[active];
  return (
    <section id="tour" className="frame tour">
      <div className="pad">
        <small>Product tour</small>
        <h2>How it works</h2>
        <div className="step-list">
          {steps.map(([name, description], i) => (
            <button
              type="button"
              key={name}
              aria-pressed={active === i}
              aria-label={`0${i + 1}${name}`}
              onClick={() => selectStep(i)}
            >
              <span>0{i + 1}</span>
              {name}
              <small>{description}</small>
            </button>
          ))}
        </div>
        <Link className="cta" href="/account">
          Create a workspace
          <ArrowUpRight size={16} />
        </Link>
      </div>
      <div ref={playback.ref} className="stage" data-step={active} data-running={playback.running}>
        <div className="tour-toolbar">
          <b>Workflow preview</b>
          {!playback.reduced && (
            <button
              className="playback"
              type="button"
              aria-label={complete ? "Replay tour" : playback.paused ? "Resume tour" : "Pause tour"}
              onClick={() => (complete ? selectStep(0) : playback.setPaused(!playback.paused))}
            >
              {complete ? (
                <RotateCcw size={17} />
              ) : playback.paused ? (
                <Play size={17} />
              ) : (
                <Pause size={17} />
              )}
            </button>
          )}
        </div>
        <div className="sheet" key={`${pass}-${active}`}>
          <div className="sheet-heading">
            <span>0{active + 1}</span>
            {["Knowledge sources", "Playground", "Website widget", "Review queue"][active]}
          </div>
          <div className="scene">
            <Scenario step={active} />
          </div>
          {active === 2 && (
            <div className="channel-options">
              <b>Website widget</b>Hosted chat<span>REST API</span>
            </div>
          )}
          <MousePointer2
            className="pointer"
            fill="#14131d"
            color="white"
            size={29}
            aria-hidden="true"
          />
        </div>
        <div className="tour-caption">
          <b>{title}</b> &middot; {text}
          <div className="tracks" aria-hidden="true">
            {steps.map(([name], i) => (
              <i key={name} data-done={active > i || complete}>
                {i === active && <span key={pass} onAnimationEnd={next} />}
              </i>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const features = [
  ["Actions", Zap, "Choose a workflow to see what the agent asks first."],
  ["Chat widget", MessageCircle, "Answer questions on the page where they come up."],
  ["Inbox", Inbox, "Give a teammate the context to take over."],
  ["Analytics", ChartColumn, "Compare conversation volume by day."],
  ["Playground", FlaskConical, "Trace a reply back to the passage that supports it."],
] as const;
const requests = [
  ["Orders", "Where’s my package?", "What’s your order number?"],
  ["Bookings", "Can I schedule a demo?", "Which day works best for you?"],
  ["Handoff", "Can I talk to a person?", "May I share this conversation with our support team?"],
] as const;

function FeatureExample({ index }: { index: number }) {
  const [action, select] = useState(0);
  switch (index) {
    case 0:
      return (
        <>
          <div className="request-list">
            {requests.map(([name], i) => (
              <button
                key={name}
                type="button"
                aria-pressed={action === i}
                onClick={() => select(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="transcript" key={action}>
            <p>{requests[action][1]}</p>
            <strong>
              <CornerDownRight />
              {requests[action][2]}
            </strong>
          </div>
        </>
      );
    case 1:
      return (
        <div className="transcript">
          <p>Do you ship on weekends?</p>
          <strong>
            <MessageCircle />
            We ship Monday to Friday.
          </strong>
        </div>
      );
    case 2:
      return (
        <div className="transcript">
          <p>I need to exchange a gift. I don’t have a receipt.</p>
          <strong>
            <Inbox />
            Exchange request
          </strong>
          <small>Needs a person · Missing receipt</small>
        </div>
      );
    case 3:
      return (
        <div className="bars" role="img" aria-label="Example conversation volume by day">
          {[31, 56, 26, 73, 50, 89, 69].map((h, i) => (
            <div key={h}>
              <i style={{ height: `${h}%` }} />
              {"MTWTFSS"[i]}
            </div>
          ))}
        </div>
      );
    default:
      return (
        <div className="transcript">
          <p>We ship Monday to Friday.</p>
          <strong>
            <FileText />
            Shipping policy.pdf
          </strong>
          <small>“Orders ship Monday to Friday.”</small>
        </div>
      );
  }
}
export function Features() {
  const [current, choose] = useState(0);
  const [title, Icon, description] = features[current];
  return (
    <section className="frame pad" id="features">
      <small>Feature preview</small>
      <h2>
        Inside the <em>toolbox.</em>
      </h2>
      <div className="feature-index">
        <div className="tool-list">
          {features.map(([name, Glyph], i) => (
            <button type="button" aria-pressed={i === current} key={name} onClick={() => choose(i)}>
              <Glyph size={21} />
              {name}
              <ArrowUpRight size={19} />
            </button>
          ))}
        </div>
        <div className="workbench" aria-live="polite">
          <div key={title}>
            <h3>
              <Icon /> {title}
            </h3>
            <p>{description}</p>
            <FeatureExample index={current} />
          </div>
        </div>
      </div>
    </section>
  );
}

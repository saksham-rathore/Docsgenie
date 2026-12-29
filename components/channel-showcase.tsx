"use client";
import {
  ArrowUp,
  BookOpen,
  Check,
  CodeXml,
  FileText,
  History,
  LoaderCircle,
  MessageCircle,
  Package,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { Mark } from "./brand";
import { usePreview } from "./use-preview";
import "./channel-showcase.css";

const channels = [
  {
    name: "Chat bubble",
    icon: MessageCircle,
    question: "How long do returns take?",
    answer: "Once we receive your return, your refund should appear in 3–5 business days.",
    source: "Returns policy",
  },
  {
    name: "Spotlight",
    icon: Sparkles,
    question: "Can I exchange a gift?",
    answer:
      "Yes. Bring your gift receipt to any store within 30 days, or start an exchange online.",
    source: "Gift exchanges",
  },
  {
    name: "Help center",
    icon: BookOpen,
    question: "How do I change my delivery address?",
    answer:
      "Open Orders and select Edit address before your parcel ships. If it’s already on the way, contact the carrier to request a redirect.",
    source: "Delivery guide",
  },
  {
    name: "API",
    icon: CodeXml,
    question: "When will my order arrive?",
    answer: "Your parcel is on the way. Delivery is expected on Friday.",
    source: "Order status",
  },
];
function ChannelScene({ index }: { index: number }) {
  const item = channels[index];
  const api = index === 3;
  return (
    <div className="channel-scene" data-layout={index}>
      {index === 2 && (
        <aside className="help-rail">
          <Mark />
          <b>Help center</b>
          <span>
            <Plus />
            New chat
          </span>
          <span>
            <Search />
            Search
          </span>
          <span>
            <History />
            History
          </span>
          <span>
            <BookOpen />
            Guides
          </span>
        </aside>
      )}
      {api && (
        <div className="request">
          <b>
            <CodeXml /> API request
          </b>
          <code>
            <strong>POST</strong> /chat
          </code>
          <pre>{'{\n  "message":\n    "When will my order arrive?",\n  "order": "4829"\n}'}</pre>
          <span>
            <Check />
            Response received
          </span>
        </div>
      )}
      <div className="channel-panel">
        <div className="channel-head">
          <Mark />
          {api ? "Order assistant" : "Support agent"}
          <span>Preview</span>
        </div>
        <div className="channel-body">
          <div className="channel-hello">
            <Sparkles />
            <b>What can I help with?</b>
            <small>Ask about orders, shipping or returns.</small>
          </div>
          <div className="customer-line">{item.question}</div>
          <div className="channel-search">
            <LoaderCircle />
            {api ? "Reading order status" : "Searching the help center"}
          </div>
          <div className="channel-answer">
            <Sparkles />
            {item.answer}
          </div>
          {api ? (
            <div className="order-card">
              <Package />
              <div>
                <b>Order #4829</b>
                <span>
                  <Truck />
                  In transit
                </span>
              </div>
            </div>
          ) : (
            <div className="source-chip">
              <FileText />
              {item.source}
            </div>
          )}
        </div>
        <div className="channel-compose">
          <span>Ask a question…</span>
          <i>{item.question}</i>
          <ArrowUp />
        </div>
      </div>
    </div>
  );
}

export function ChannelShowcase() {
  const player = usePreview();
  const [active, setActive] = useState(0);
  const [run, setRun] = useState(0);
  const [finished, setFinished] = useState(false);
  const [manual, setManual] = useState(false);
  function start(i: number, manualSelection: boolean) {
    setActive(i);
    setRun((n) => n + 1);
    setFinished(false);
    setManual(manualSelection);
    player.setPaused(false);
  }
  function advance() {
    if (manual || active === channels.length - 1) setFinished(true);
    else setActive(active + 1);
  }
  return (
    <section className="frame channel-showcase" id="channels" aria-label="Channel previews">
      <div className="pad">
        <small>Channel preview</small>
        <h2>
          One agent, many ways to help. <em>See how it fits into your site or app.</em>
        </h2>
      </div>
      <div className="channel-tabs">
        {channels.map(({ name, icon: Icon }, i) => (
          <button
            type="button"
            key={name}
            onClick={() => start(i, true)}
            aria-pressed={active === i}
            aria-controls="channel-stage"
          >
            <Icon size={17} />
            {name}
          </button>
        ))}
      </div>
      <div
        className="stage channel-stage"
        id="channel-stage"
        ref={player.ref}
        data-running={player.running}
        data-channel={active}
      >
        <ChannelScene key={`${active}-${run}`} index={active} />
        {!player.reduced && (
          <div className="channel-player">
            <button
              type="button"
              aria-label={
                finished
                  ? "Replay all channels"
                  : player.paused
                    ? "Resume channel preview"
                    : "Pause channel preview"
              }
              onClick={() => (finished ? start(0, false) : player.setPaused(!player.paused))}
            >
              {finished ? <RotateCcw /> : player.paused ? <Play /> : <Pause />}
            </button>
            <div>
              <i key={`${active}-${run}`} onAnimationEnd={advance} />
            </div>
            <span>0{active + 1} / 04</span>
          </div>
        )}
      </div>
    </section>
  );
}

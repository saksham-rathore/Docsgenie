"use client";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Check,
  ChevronRight,
  Headset,
  LoaderCircle,
  MessagesSquare,
  MousePointer2,
  Package,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { OrderPreview, SourcePreview } from "./source-preview";
import "./source-preview.css";
import { RouteMap } from "./map";
import { usePreview } from "./use-preview";

const scenes = [
  [
    "Where’s my order?",
    "Your order is out for delivery! It should arrive today between 2 and 4 PM.",
    "Order #4829",
    "Out for delivery",
  ],
  [
    "Which plan fits a team with three agents?",
    "Growth includes three agents and 5,000 message credits per month.",
    "Growth",
    "$99 / month",
  ],
  [
    "How do I add a teammate?",
    "Open your workspace settings, enter their work email, and choose a role before sending the invitation.",
    "Workspace settings",
    "Team invitations",
  ],
];
export function Demo({
  start = 0,
  initialChoices = false,
  animate = false,
}: {
  animate?: boolean;
  initialChoices?: boolean;
  start?: number;
}) {
  const [index, go] = useState(start),
    [choose, set] = useState(initialChoices);
  const playback = usePreview();
  const [replay, restart] = useState(0);
  const [inspect, setInspect] = useState<"sources" | "order" | null>(null);
  const [finished, finish] = useState(false);
  const playing = animate && !finished && !playback.reduced;
  const [question, answer, title, detail] = scenes[index];
  function change(i: number) {
    finish(true);
    setInspect(null);
    go((i + scenes.length) % scenes.length);
    set(false);
  }
  return (
    <div
      ref={playback.ref}
      className="demo"
      data-running={!playing || playback.running}
      data-intro={playing}
    >
      <div className="chat">
        <div className="chathead">
          <div className="bot">
            <Headset size={22} />
          </div>
          <div>
            <b>Support agent</b>
            <small>Interactive preview</small>
          </div>
          <div className="chat-controls">
            {animate && !playing && index === 0 && (
              <button
                type="button"
                aria-label={inspect ? "Back to chat" : "View knowledge sources"}
                onClick={() => {
                  finish(true);
                  set(false);
                  setInspect(inspect ? null : "sources");
                }}
              >
                {inspect ? <X size={17} /> : <BookOpen size={17} />}
              </button>
            )}
            {playing && (
              <button
                className="playback"
                type="button"
                aria-label={playback.paused ? "Resume chat preview" : "Pause chat preview"}
                onClick={() => playback.setPaused(!playback.paused)}
              >
                {playback.paused ? <Play size={16} /> : <Pause size={16} />}
              </button>
            )}
            <button
              type="button"
              aria-label="Restart preview"
              onClick={() => {
                change(0);
                finish(false);
                playback.setPaused(false);
                restart((n) => n + 1);
              }}
            >
              <RotateCcw size={17} />
            </button>
          </div>
        </div>
        {inspect ? (
          <>
            <div className="conversation" aria-live="polite">
              {inspect === "sources" ? <SourcePreview /> : <OrderPreview />}
            </div>
            <div className="ask">
              <button
                type="button"
                onClick={() => setInspect(inspect === "sources" ? "order" : null)}
              >
                {inspect === "sources" ? "See order workflow" : "Back to answer"}
                <span>
                  <ArrowRight size={18} />
                </span>
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="conversation" key={question + replay} aria-live="polite">
              {playing && (
                <div className="chat-story" aria-hidden="true">
                  <SourcePreview animated />
                  <OrderPreview />
                  <div className="lookup">
                    <LoaderCircle size={15} />
                    Checking order #4829
                  </div>
                  <div className="draft">
                    <div>{question}</div>
                    <MousePointer2 fill="#16151d" color="white" size={28} />
                  </div>
                </div>
              )}
              <div className="bubble">{question}</div>
              <div className="reply">
                <Sparkles size={17} fill="currentColor" />
                <div>{answer}</div>
              </div>
              <div
                className="shipment"
                onAnimationEnd={(event) => {
                  if (event.animationName === "trace") finish(true);
                }}
              >
                {index === 0 ? (
                  <RouteMap />
                ) : (
                  <div className="sample">
                    {index === 1 ? <BookOpen /> : <UserRound />}
                    {index === 1 ? "Plan comparison" : "Team access"}
                  </div>
                )}
                <div className="parcel">
                  {index === 0 ? <Package size={22} /> : <Check />}
                  <div>
                    <b>{title}</b>
                    <small>{detail}</small>
                  </div>
                </div>
              </div>
            </div>
            <div className="ask">
              {choose && (
                <div className="questions">
                  {scenes.map(([q], i) => (
                    <button type="button" key={q} onClick={() => change(i)}>
                      {q}
                      <ChevronRight size={15} />
                    </button>
                  ))}
                </div>
              )}
              <button
                type="button"
                aria-expanded={choose}
                onClick={() => {
                  finish(true);
                  set(!choose);
                }}
              >
                {choose ? "Close questions" : "Try another question"}
                <span>{choose ? <X size={16} /> : <ArrowUp size={18} />}</span>
              </button>
            </div>
          </>
        )}
      </div>
      <div className="pager">
        <button type="button" aria-label="Previous example" onClick={() => change(index - 1)}>
          <ArrowLeft size={17} />
        </button>
        {scenes.map(([q], i) => (
          <button
            key={q}
            type="button"
            aria-label={q}
            aria-pressed={i === index}
            onClick={() => change(i)}
          >
            <i />
          </button>
        ))}
        <button type="button" aria-label="Next example" onClick={() => change(index + 1)}>
          <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}
export function ShowDemo({ index = 0, children }: { index?: number; children?: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [visible, setVisible] = useState(false);
  return (
    <>
      <button
        type="button"
        className={children ? "case" : "cta alt"}
        onClick={() => {
          setVisible(true);
          ref.current?.showModal();
        }}
      >
        {children ?? (
          <>
            <Play size={15} fill="currentColor" />
            Try the demo
          </>
        )}
      </button>
      <dialog onClose={() => setVisible(false)} ref={ref} aria-label="Interactive product demo">
        <div className="stage">
          <button
            type="button"
            className="close-demo"
            aria-label="Close demo"
            onClick={() => ref.current?.close()}
          >
            <X size={18} />
          </button>
          {visible && <Demo start={index} initialChoices={!children} />}
        </div>
      </dialog>
    </>
  );
}
export function QuickHelp() {
  const [show, set] = useState(false);
  return (
    <div className="quick">
      {show && (
        <div>
          <strong>Explore the preview</strong>
          <Link href="/#tour" onClick={() => set(false)}>
            How does it work?
          </Link>
          <a href="/pricing">What does it cost?</a>
          <a href="/account">Create a workspace</a>
        </div>
      )}
      <button
        type="button"
        aria-label="Quick links"
        aria-expanded={show}
        onClick={() => set(!show)}
      >
        {show ? <X /> : <MessagesSquare />}
      </button>
    </div>
  );
}

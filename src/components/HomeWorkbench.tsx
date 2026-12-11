"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ENGINEERING_TOPICS } from "@/data/profile";

export default function HomeWorkbench() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = ENGINEERING_TOPICS.length;
    let next: number;
    switch (event.key) {
      case "ArrowRight":
        next = (index + 1) % count;
        break;
      case "ArrowLeft":
        next = (index + count - 1) % count;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = count - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActiveIndex(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className="border border-line bg-panel" aria-labelledby="engineering-heading">
      <h2 id="engineering-heading" className="px-5 py-4 text-lg font-semibold text-ink">
        我做过的几类工程
      </h2>
      <div
        role="tablist"
        aria-labelledby="engineering-heading"
        className="grid grid-cols-4 border-y border-line bg-canvas"
      >
        {ENGINEERING_TOPICS.map((topic, index) => (
          <button
            key={topic.id}
            ref={(element) => { tabs.current[index] = element; }}
            id={`tab-${topic.id}`}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-controls={`panel-${topic.id}`}
            tabIndex={index === activeIndex ? 0 : -1}
            onClick={() => setActiveIndex(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`min-h-12 cursor-pointer px-1 py-2 text-balance text-xs font-medium transition-colors sm:text-[13px] ${
              index === activeIndex
                ? "bg-raised text-ink shadow-[inset_0_-2px_0_var(--color-accent)]"
                : "text-muted hover:bg-raised hover:text-ink"
            }`}
          >
            {topic.label}
          </button>
        ))}
      </div>

      {ENGINEERING_TOPICS.map((topic, index) => {
        const external = topic.href.startsWith("https://");
        return (
          <div
            key={topic.id}
            id={`panel-${topic.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${topic.id}`}
            hidden={activeIndex !== index}
            className="workbench-grid p-5 sm:p-6"
          >
            <h3 className="text-balance text-xl leading-snug font-semibold text-ink">
              {topic.question}
            </h3>
            <p className="mt-3 text-sm leading-7 text-secondary">{topic.experience}</p>
            <Link
              href={topic.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-accent hover:underline underline-offset-4"
            >
              {topic.reading}
              {external ? <ArrowUpRight size={15} /> : <ArrowRight size={15} />}
            </Link>
          </div>
        );
      })}
    </section>
  );
}

import React, { useEffect, useRef } from "react";
import Card from "./Card";
import Footer from "./Footer";

/*
  Free-scrolling stacked cards:
  - Each section is a full-height card (.stack-card) with negative bottom margin to overlap.
  - IntersectionObserver toggles .card-inview to play soft entrance animation.
  - frame overflow hidden keeps inner mock visuals contained.
*/

const cards = [
  {
    id: 0,
    type: "hero",
    title: "Stay motivated and\nreach your goals",
    body:
      "Speak Tutor keeps you motivated and accountable to achieve your goals. Learning a language is better with someone by your side."
  },
  {
    id: 1,
    type: "features",
    title: "Talk about anything,\nanytime, anywhere",
    body:
      "Speak Tutor is your on-the-go conversational partner. Practice speaking on any topic, anytime, no matter how niche."
  },
  {
    id: 2,
    type: "message",
    title: "Build a relationship\nwith your tutor",
    body:
      "Speak Tutor designs a personalized curriculum as unique as you are by getting to know you on a surprisingly deep level."
  }
];

export default function CardStack() {
  const refs = useRef([]);

  useEffect(() => {
    refs.current = refs.current.slice(0, cards.length);
    // start in initial state
    refs.current.forEach((el) => {
      if (!el) return;
      el.classList.add("card-init");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          // when card is at least ~18% visible, reveal it
          if (entry.isIntersecting && entry.intersectionRatio > 0.18) {
            el.classList.add("card-inview");
            el.classList.remove("card-init");
          }
        });
      },
      { threshold: [0, 0.18, 0.35, 0.6] }
    );

    refs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <div>
        {cards.map((c, i) => (
          <section
            key={c.id}
            ref={(el) => (refs.current[i] = el)}
            className="stack-card surface frame"
            aria-label={`card-${i}`}
          >
            <Card data={c} />
          </section>
        ))}
      </div>

      <div className="testimonial-spot">
        <Footer />
      </div>
    </div>
  );
}

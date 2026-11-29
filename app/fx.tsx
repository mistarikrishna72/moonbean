"use client";
import { useEffect, useState } from "react";
import "./brew.css";

const CUP = "M50 100H150L140 165Q137 185 115 185H85Q63 185 60 165Z";

export function Preloader({ onDone }: { onDone: () => void }) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setP((x) => Math.min(100, x + 1)), 30);
    return () => clearInterval(id);
  }, []);
  useEffect(() => { if (p === 100) onDone(); }, [p, onDone]);

  const fill = Math.min(1, Math.max(0, (p - 22) / 70));
  const level = 185 - fill * 76;
  const status = p < 22 ? "Grinding the beans…" : p < 92 ? "Pouring your coffee…" : "Ready. Enjoy the night.";

  return (
    <div className={`brew ${p === 100 ? "gone" : ""}`} role="status" aria-label="Loading">
      <svg width="220" height="230" viewBox="0 0 200 210" fill="none" aria-hidden>
        <defs><clipPath id="inside"><path d={CUP} /></clipPath></defs>
        {/* coffee machine spout */}
        <rect x="62" y="8" width="76" height="24" rx="10" fill="#ffe9a8" />
        <path d="M84 32H116L108 48H92Z" fill="#cdb877" />

        {p < 22 && [90, 100, 110].map((x, i) => (
          <ellipse key={x} className="drop" style={{ animationDelay: `${i * 0.22}s` }} cx={x} cy="55" rx="4" ry="6" fill="#a8602f" />
        ))}
        {p >= 22 && p < 92 && <path className="stream" d={`M100 48V${level}`} stroke="#a8602f" strokeWidth="6" />}

        <g clipPath="url(#inside)">
          <rect x="45" y={level} width="110" height={185 - level} fill="#7a3f1c" />
          {fill > 0 && <rect x="45" y={level} width="110" height="8" fill="#e3b583" />}
        </g>
        <path d={CUP} stroke="#fff6ea" strokeWidth="5" strokeLinejoin="round" />
        <path d="M148 115C180 108 180 160 142 158" stroke="#fff6ea" strokeWidth="6" strokeLinecap="round" />
        <path d="M35 196H165" stroke="#fff6ea" strokeWidth="6" strokeLinecap="round" />

        {p >= 92 && [70, 130].map((x, i) => (
          <path key={x} className="vapour" style={{ animationDelay: `${i * 0.4}s` }} d={`M${x} 90q-9-12 0-22t0-22`} stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        ))}
      </svg>
      <p className="display text-4xl font-black">{p}%</p>
      <div className="brew-bar"><i style={{ width: `${p}%` }} /></div>
      <p className="text-sm text-white/80">{status}</p>
    </div>
  );
}

export function Letters({ text }: { text: string }) {
  let i = 0;
  return (
    <span className="letters">
      <span className="sr-only">{text}</span>
      {text.split(" ").map((word, w) => (
        <span key={w} aria-hidden className="mr-[0.25em] inline-block whitespace-nowrap">
          {[...word].map((c) => (
            <span key={i} className="ch" style={{ transitionDelay: `${i++ * 35}ms` }}>{c}</span>
          ))}
        </span>
      ))}
    </span>
  );
}

export function useReveal(ready: boolean) {
  useEffect(() => {
    if (!ready) return;
    const io = new IntersectionObserver((list) =>
      list.forEach((e) => e.target.classList.toggle("in", e.isIntersecting)));
    document.querySelectorAll(".letters, .reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ready]);
}
"use client";
import { FormEvent, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp, CalendarHeart, MessageCircleMore, X } from "lucide-react";
import "./brew.css";

const WHATSAPP = "919427162414"; // country code + number, no +

export default function Extras() {
  const path = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<boolean | null>(null);
  const [today, setToday] = useState("");

  useEffect(() => {
    const check = () => {
      const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(new Date()));
      setOpen(hour >= 8); // open 8 AM to midnight
      setToday(new Date().toLocaleDateString("en-CA"));
    };
    const scroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      setScrolled(scrollY > innerHeight);
    };
    const move = (e: PointerEvent) => {
      const el = ring.current;
      if (!el || e.pointerType !== "mouse") return;
      const target = e.target as Element;
      el.style.opacity = target.closest(".dock") ? "0" : "1"; // no ring over side buttons
      el.style.translate = `${e.clientX - 18}px ${e.clientY - 18}px`;
      el.style.scale = target.closest("a, button, summary, .fx") ? "1.5" : "1";
    };
    check();
    scroll();
    const timer = setInterval(check, 60000);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("pointermove", move);
    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("pointermove", move);
    };
  }, [path]);

  if (path !== "/") return null;

  function book(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = `Hi Moonbean! Table request\nName: ${f.get("name")}\nDate: ${f.get("date")}\nTime: ${f.get("time")}\nGuests: ${f.get("guests")}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
    dialog.current?.close();
  }

  const field = "w-full rounded-2xl bg-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-[#ffe9a8] [color-scheme:dark]";

  return (
    <>
      <div ref={bar} className="fixed left-0 top-0 z-50 h-1 w-full origin-left bg-[#ffe9a8]" style={{ transform: "scaleX(0)" }} />
      <div ref={ring} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[90] h-9 w-9 rounded-full border-2 border-[#ffe9a8]/70 opacity-0 transition-[scale,opacity] duration-200" />

      {open !== null && (
        <p className="fixed left-4 top-24 z-30 hidden items-center gap-2 rounded-full bg-black/50 px-4 py-2 text-xs text-white backdrop-blur md:left-auto md:right-4 md:flex">
          <span className={`h-2 w-2 rounded-full ${open ? "animate-pulse bg-green-400" : "bg-red-400"}`} />
          {open ? "Open now, till midnight" : "Closed, opens 8 AM"}
        </p>
      )}

      <div className="dock fixed bottom-5 right-5 z-40 flex flex-col gap-4">
        {scrolled && (
          <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })} className="dock-btn bg-white text-[#17113a]">
            <ArrowUp className="fly" /><span className="dock-tip">Back to top</span>
          </button>
        )}
        <button aria-label="Reserve a table" onClick={() => dialog.current?.showModal()} className="dock-btn bg-[#ffe9a8] text-[#17113a]">
          <CalendarHeart className="wiggle" /><span className="dock-tip">Reserve a table</span>
        </button>
        <a aria-label="Chat on WhatsApp" target="_blank" rel="noreferrer" className="dock-btn pulse bg-[#25d366] text-white"
          href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi Moonbean!")}`}>
          <MessageCircleMore className="hop" /><span className="dock-tip">Chat on WhatsApp</span>
        </a>
      </div>

      <dialog ref={dialog} aria-label="Reserve a table" className="m-auto w-[min(92vw,26rem)] rounded-3xl border border-white/20 bg-[#17113a] p-6 text-white backdrop:bg-black/70 backdrop:backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <h2 className="display text-xl font-bold">Reserve a table</h2>
          <button aria-label="Close" onClick={() => dialog.current?.close()}><X /></button>
        </div>
        <form onSubmit={book} className="mt-5 space-y-3">
          <input name="name" required placeholder="Your name" aria-label="Your name" className={field} />
          <input name="date" required type="date" min={today} aria-label="Date" className={field} />
          <input name="time" required type="time" min="08:00" max="23:30" aria-label="Time" className={field} />
          <input name="guests" required type="number" min={1} max={12} placeholder="Guests" aria-label="Guests" className={field} />
          <button className="w-full rounded-full bg-[#ffe9a8] py-3 font-bold text-black">Send on WhatsApp</button>
        </form>
      </dialog>
    </>
  );
}
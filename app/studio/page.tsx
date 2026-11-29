"use client";
import Link from "next/link";
import { FormEvent, PointerEvent, useState } from "react";
import { ArrowUpRight, Check, Image as Poster, MessageCircle, Monitor, Plus, Sparkle, X } from "lucide-react";
import { Letters, useReveal } from "../fx";

const WHATSAPP = "91XXXXXXXXXX"; // country code + number, no +
const SHOW_POSTERS = false; // true after adding public/poster-1.png to poster-3.png

const services = [
  { Icon: Monitor, name: "Front-end websites", text: "The design and screens visitors see, made for phone and desktop." },
  { Icon: Poster, name: "Posters", text: "Offers, festivals, events, launches and social posts." },
];
const included = ["Website design and front-end", "Phone-friendly layout", "Animations and 3D (in 3D projects)", "WhatsApp chat or enquiry button", "Posters and social creatives"];
const excluded = ["Backend or database", "Login and user accounts", "Online payments", "Admin panel to edit content", "Monthly maintenance"];
const plans = [
  { name: "Single poster", inr: "₹200", usd: "$2", items: ["1 design", "2 rounds of changes"] },
  { name: "Poster pack", inr: "₹1,500", usd: "$16", items: ["8 posters, one order", "2 rounds of changes each"] },
  { name: "Landing page", inr: "from ₹4,000", usd: "from $43", items: ["1 page", "Phone friendly", "WhatsApp button"] },
  { name: "Business website", inr: "from ₹10,000", usd: "from $107", items: ["Up to 5 pages", "Front-end only", "Enquiry on WhatsApp"] },
  { name: "3D website", inr: "from ₹12,000", usd: "from $128", items: ["Custom 3D hero", "Scroll animations", "Front-end only"] },
];
const steps = [
  ["Share details", "Send your logo and business information."],
  ["Preview", "You see the first design."],
  ["Build", "I build it and you review."],
  ["Deliver", "You pay the balance and get your work."],
];
const faqs = [
  ["Do you make fully working web apps?", "No. I build the front-end only: no backend, logins, database or online payments."],
  ["Is there a monthly fee?", "No. You pay once for each task. A new task is a new payment."],
  ["How do payments work?", "50% in advance and 50% before final delivery."],
  ["Are domain and hosting included?", "No. You pay for them separately."],
  ["Can I ask for changes later?", "Changes included in your plan are free. Anything after delivery is a new task."],
];
// [field name, label, required]
const brief: [string, string, boolean][] = [
  ["Your name", "Your name", true],
  ["Business name", "Business name", true],
  ["What you do", "What does your business do?", true],
  ["Products or services", "Main products or services, with prices", true],
  ["How customers order", "How do customers order or contact you?", true],
  ["Address and timings", "Address and opening hours", false],
  ["Deadline", "When do you need it?", true],
  ["Other details", "Offers, style you like, anything else", false],
];
const words = ["Front-end", "Posters", "Next.js", "Tailwind CSS", "Figma", "Canva"];

function tilt(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget, r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--x", `${x * 100}%`);
  el.style.setProperty("--y", `${y * 100}%`);
  if (e.pointerType === "mouse")
    el.style.transform = `perspective(800px) rotateY(${(x - 0.5) * 10}deg) rotateX(${(0.5 - y) * 10}deg) translateY(-6px)`;
}
const hover = { onPointerMove: tilt, onPointerLeave: (e: PointerEvent<HTMLElement>) => { e.currentTarget.style.transform = ""; } };
const wa = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

function Preview() {
  return (
    <div aria-hidden className="relative pb-8 pr-4">
      {/* orbit rings and glow */}
      <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-white/15" />
      <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full border border-white/20" />
      <div className="float absolute right-0 top-0 h-40 w-40 rounded-full bg-[#ffe9a8] opacity-30 blur-3xl" />

      {/* desktop window */}
      <div className="relative rotate-2 overflow-hidden rounded-2xl border border-white/25 bg-[#0d0a24] shadow-2xl transition duration-500 group-hover:rotate-0 group-hover:scale-105">
        <div className="flex gap-2 p-3">
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />)}
        </div>
        <div className="aspect-video" style={{ background: "url(/work-desktop.png) top / cover, linear-gradient(135deg, #17113a, #6a4cff)" }} />
      </div>

      {/* phone */}
      <div className="absolute -left-3 bottom-0 w-[24%] -rotate-6 rounded-[1.4rem] border-4 border-[#0d0a24] bg-[#0d0a24] shadow-2xl transition duration-500 group-hover:-translate-y-3 group-hover:rotate-0">
        <div className="aspect-[9/19] rounded-2xl" style={{ background: "url(/work-mobile.png) top / cover, linear-gradient(160deg, #c92f70, #17113a)" }} />
      </div>
    </div>
  );
}

export default function Studio() {
  const [dollar, setDollar] = useState(false);
  useReveal(true);

  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = ["Need", ...brief.map(([name]) => name), "Logo"].map((key) => `${key}: ${f.get(key) || "-"}`);
    window.open(wa(`Hi Krishna! New project details:\n\n${lines.join("\n")}`), "_blank");
  }

  const box = "fx rounded-3xl border border-white/20 bg-white/5 p-6";
  const wrap = "mx-auto max-w-6xl px-6 py-20";
  const title = "display text-3xl font-black md:text-5xl";
  const button = "inline-flex items-center gap-2 rounded-full bg-[#ffe9a8] px-7 py-4 font-bold text-black";
  const field = "w-full rounded-2xl bg-white/10 px-5 py-4 outline-none focus:ring-2 focus:ring-[#ffe9a8] [&>option]:text-black";

  return (
    <main className="relative overflow-hidden">
      <div aria-hidden className="float pointer-events-none absolute -right-32 -top-32 h-[32rem] w-[32rem] rounded-full bg-[#6a4cff] opacity-40 blur-[120px]" />
      <div aria-hidden className="float pointer-events-none absolute -left-40 top-[40rem] h-[28rem] w-[28rem] rounded-full bg-[#ff5fa2] opacity-25 blur-[120px]" />

      <nav className="relative mx-auto flex max-w-6xl items-center justify-between p-6">
        <b className="display">krishna<span className="text-[#ffe9a8]">.</span></b>
        <div className="flex gap-6 text-sm">
          <a href="#work">Work</a><a href="#pricing">Pricing</a><a href="#contact">Contact</a>
        </div>
      </nav>

      <header className={`${wrap} relative`}>
        <p className="mb-4 text-[#ffe9a8]">Front-end developer and poster designer</p>
        <h1 className="display text-[clamp(2.2rem,8vw,5.5rem)] font-black leading-tight">
          <Letters text="I make businesses look worth visiting." />
        </h1>
        <p className="mt-6 max-w-xl text-lg opacity-80">Hi, I'm Krishna Mistari. I design front-end websites and posters, working solo. One task, one payment.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#contact" className={button}><MessageCircle size={20} /> Start a project</a>
          <a href="#work" className="rounded-full border border-white/50 px-7 py-4">See my work</a>
        </div>
      </header>

      <div className="relative -rotate-2 scale-105 overflow-hidden bg-[#ffe9a8] py-4 text-[#17113a]">
        <div className="marquee">
          {[...words, ...words, ...words, ...words].map((word, i) => (
            <span key={i} className="display flex items-center gap-5 whitespace-nowrap pr-5 text-xl font-black">{word}<Sparkle size={18} fill="currentColor" /></span>
          ))}
        </div>
      </div>

      <section id="work" className={wrap}>
        <h2 className={title}><Letters text="Featured work" /></h2>
        <div className="reveal mt-8">
          <Link href="/" {...hover} className="fx group grid items-center gap-10 rounded-[2rem] border border-white/20 bg-gradient-to-br from-[#2a1f5c] via-[#5b2a6e] to-[#c92f70] p-8 md:grid-cols-2 md:p-14">
            <div>
              <p className="text-sm text-[#ffe9a8]">Concept project</p>
              <p className="display mt-3 text-4xl font-black md:text-6xl">moonbean</p>
              <p className="mt-4 max-w-md">A café website with a 3D coffee cup, scroll animations and WhatsApp table requests.</p>
              <div className="mt-5 flex flex-wrap gap-2 text-xs">
                {["Next.js", "Three.js", "Tailwind CSS"].map((tag) => <span key={tag} className="rounded-full border border-white/30 bg-white/10 px-3 py-1">{tag}</span>)}
              </div>
              <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-black">Open live demo <ArrowUpRight size={18} /></span>
            </div>
            <Preview />
          </Link>
        </div>
        {SHOW_POSTERS && (
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} {...hover} role="img" aria-label={`Sample poster ${n}`} className="fx aspect-[4/5] rounded-3xl border border-white/20 bg-cover bg-center" style={{ backgroundImage: `url(/poster-${n}.png)` }} />
            ))}
          </div>
        )}
      </section>

      <section className={wrap}>
        <h2 className={title}><Letters text="What I do" /></h2>
        <div className="reveal mt-8 grid gap-4 md:grid-cols-2">
          {services.map(({ Icon, name, text }) => (
            <article key={name} {...hover} className={box}>
              <Icon className="pop text-[#ffe9a8]" size={38} strokeWidth={1.5} />
              <h3 className="display mt-5 text-lg font-bold">{name}</h3>
              <p className="mt-2 opacity-80">{text}</p>
            </article>
          ))}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className={box}>
            <h3 className="display font-bold">Included</h3>
            <ul className="mt-4 space-y-3">{included.map((t) => <li key={t} className="flex gap-2"><Check className="shrink-0 text-green-400" />{t}</li>)}</ul>
          </div>
          <div className={box}>
            <h3 className="display font-bold">Not included</h3>
            <ul className="mt-4 space-y-3">{excluded.map((t) => <li key={t} className="flex gap-2"><X className="shrink-0 text-red-400" />{t}</li>)}</ul>
          </div>
        </div>
      </section>

      <section id="pricing" className={wrap}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className={title}><Letters text="One-time pricing" /></h2>
          <button onClick={() => setDollar(!dollar)} className="rounded-full border border-white/40 px-5 py-2">Show in {dollar ? "₹ INR" : "$ USD"}</button>
        </div>
        <div className="reveal mt-8 grid gap-4 md:grid-cols-3">
          {plans.map((p) => (
            <article key={p.name} {...hover} className={`${box} flex flex-col`}>
              <h3 className="display font-bold">{p.name}</h3>
              <p className="display mt-4 text-2xl font-black text-[#ffe9a8]">{dollar ? p.usd : p.inr}</p>
              <p className="text-sm opacity-60">one-time</p>
              <ul className="my-6 flex-1 space-y-3">
                {p.items.map((item) => <li key={item} className="flex gap-2"><Check size={20} className="shrink-0 text-[#ffe9a8]" />{item}</li>)}
              </ul>
              <a target="_blank" rel="noreferrer" href={wa(`Hi Krishna, I'm interested in: ${p.name}`)} className="block rounded-full bg-white py-3 text-center font-bold text-black">Choose</a>
            </article>
          ))}
        </div>
      </section>

      <section className={wrap}>
        <h2 className={title}><Letters text="How we work" /></h2>
        <ol className="reveal mt-8 grid gap-4 md:grid-cols-4">
          {steps.map(([name, text], i) => (
            <li key={name} {...hover} className={box}>
              <b className="display text-4xl text-[#ffe9a8]">0{i + 1}</b>
              <h3 className="mt-4 text-lg font-bold">{name}</h3>
              <p className="opacity-80">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={wrap}>
        <h2 className={title}><Letters text="Questions" /></h2>
        <div className="mt-8 space-y-3">
          {faqs.map(([q, a]) => (
            <details key={q} className={`${box} group`}>
              <summary className="flex cursor-pointer list-none justify-between gap-4 font-bold">{q}<Plus className="shrink-0 transition group-open:rotate-45" /></summary>
              <p className="mt-3 opacity-80">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="contact" className={`${wrap} grid gap-10 md:grid-cols-2`}>
        <div>
          <h2 className={title}><Letters text="Tell me about your business." /></h2>
          <p className="mt-5 opacity-80">Fill this in and it opens in WhatsApp. If you have a logo or photos, attach them in the same chat.</p>
        </div>
        <form onSubmit={send} className="space-y-3">
          <select name="Need" aria-label="What do you need?" className={field}>
            {plans.map((p) => <option key={p.name}>{p.name}</option>)}
          </select>
          {brief.map(([name, label, required]) => (
            <input key={name} name={name} required={required} placeholder={label} aria-label={label} className={field} />
          ))}
          <select name="Logo" aria-label="Do you have a logo?" className={field}>
            <option>I have a logo and will send it</option><option>I don't have a logo</option>
          </select>
          <button className={`${button} w-full justify-center`}><MessageCircle size={20} /> Send on WhatsApp</button>
        </form>
      </section>

      <footer className="border-t border-white/10 p-8 text-center text-sm opacity-60">© 2026 Krishna Mistari · Front-end websites and posters</footer>
    </main>
  );
}
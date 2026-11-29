"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { PointerEvent, useCallback, useEffect, useState } from "react";
import { ArrowUpRight, Coffee, GraduationCap, Laptop, MessageCircle, Mic, Moon, PartyPopper, Plus, ShoppingBag, Sparkle } from "lucide-react";
import { Letters, Preloader, useReveal } from "./fx";

const Scene = dynamic(() => import("./Scene"), { ssr: false });
const Glass = dynamic(() => import("./Glass"), { ssr: false });
const WHATSAPP = "919427162414"; // country code + number, no +
const PORTFOLIO = "https://portfolio-phi-nine-32.vercel.app/"; // replace # with your portfolio's full https:// address
const HAS_PHOTOS = true; // needs public/gallery-1.png to gallery-4.png
const RATE = 93.5; // rupees per dollar
const usd = (rupees: number | string) => `$${(Number(rupees) / RATE).toFixed(2)}`;

const worlds = [
  ["#17113a", "#ffe9a8"], ["#d9482b", "#ffe9a8"], ["#07061a", "#9d7bff"],
  ["#102a43", "#7ae7ff"], ["#17113a", "#ff5fa2"], ["#2a1650", "#b8f24a"],
  ["#3a1230", "#ffb347"], ["#10231f", "#b8f24a"], ["#c92f70", "#ffe9a8"],
];
const night = [
  ["6 PM", "Golden hour", "Cold brews and window seats."],
  ["9 PM", "Moon Hours", "Lights dim and the secret menu opens."],
  ["11 PM", "Last stories", "Dessert, vinyl and long talks."],
];
const services = [
  { Icon: Coffee, name: "Dine in", text: "Warm lights and deep sofas." },
  { Icon: Laptop, name: "Work pods", text: "Wi-Fi, plugs and quiet corners." },
  { Icon: ShoppingBag, name: "Takeaway", text: "Order ahead on WhatsApp." },
  { Icon: PartyPopper, name: "Parties", text: "Birthdays under our moon wall." },
  { Icon: GraduationCap, name: "Brew classes", text: "Weekend sessions for beginners." },
  { Icon: Mic, name: "Open mic", text: "Fridays: poetry, music, comedy." },
];
// prices below are in rupees and shown in dollars
const drinks = [
  ["Caramel Cloud", "Need a hug", "220", "#e8922e"],
  ["Rose Mocha", "Feeling romantic", "240", "#e0607f"],
  ["Matcha Moon", "Need to focus", "260", "#8fbf45"],
];
const menu = [
  ["Coffee", [["Espresso", 120], ["Cappuccino", 180], ["Cold Brew", 210]]],
  ["Bites", [["Butter Croissant", 160], ["Paneer Panini", 240], ["Peri Peri Fries", 170]]],
  ["Sweet", [["Basque Cheesecake", 260], ["Walnut Brownie", 190], ["Tiramisu", 250]]],
] as const;
const week = [
  ["Tue", "Board game night"], ["Thu", "Vinyl requests"],
  ["Fri", "Open mic"], ["Sun", "Brew class"],
];
const gallery = [
  ["The moon wall", "#6a4cff"], ["Latte lab", "#c9713a"],
  ["Work pods", "#1f8a70"], ["Vinyl corner", "#c92f70"],
];
const faqs = [
  ["Do I need to book?", "Walk in any time. Book ahead for Fridays and parties."],
  ["Can I work from here?", "Yes. Work pods have plug points and Wi-Fi."],
  ["Do you serve vegan drinks?", "Yes. Ask for oat or almond milk."],
];

function tilt(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget, r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--x", `${x * 100}%`);
  el.style.setProperty("--y", `${y * 100}%`);
  if (e.pointerType === "mouse")
    el.style.transform = `perspective(700px) rotateY(${(x - 0.5) * 14}deg) rotateX(${(0.5 - y) * 14}deg) translateY(-8px)`;
}
const reset = (e: PointerEvent<HTMLElement>) => { e.currentTarget.style.transform = ""; };
const hover = { onPointerMove: tilt, onPointerLeave: reset };
const wa = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

function Band({ words, color, flip }: { words: string[]; color: string; flip?: boolean }) {
  return (
    <div className={`relative scale-105 overflow-hidden py-4 text-[#17113a] ${flip ? "rotate-2" : "-rotate-2"}`} style={{ background: color }}>
      <div className="marquee" style={{ animationDirection: flip ? "reverse" : "normal" }}>
        {[0, 1].map((half) => (
          <div key={half} aria-hidden={half === 1} className="display flex text-xl font-black md:text-3xl">
            {[...words, ...words].map((word, i) => (
              <span key={i} className="flex items-center gap-6 whitespace-nowrap pr-6">{word}<Sparkle size={22} fill="currentColor" /></span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const [n, setN] = useState(0);
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);
  useReveal(ready);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (list) => list.forEach((e) => e.isIntersecting && setN(Number((e.target as HTMLElement).dataset.world))),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    document.querySelectorAll("[data-world]").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);

  const [bg, accent] = worlds[n];
  const screen = "relative flex min-h-svh flex-col justify-center overflow-hidden px-6 py-24 md:px-20";
  const title = "display text-[clamp(2rem,8vw,3.75rem)] font-black leading-tight";
  const glass = "fx rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur-md";

  return (
    <main className="relative text-white">
      <Preloader onDone={done} />
      <div className="fixed inset-0 transition-colors duration-700" style={{ background: `radial-gradient(circle at 50% 40%, ${accent}33, transparent 60%), ${bg}` }} />
      <div className="fixed inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "44px 44px" }} />
      <div className="pointer-events-none fixed inset-0 z-10"><Scene accent={accent} /></div>

      <nav className="fixed inset-x-3 top-3 z-30 flex items-center justify-between rounded-full bg-black/40 px-5 py-3 backdrop-blur-xl">
        <b className="display flex items-center gap-2"><Moon size={20} fill="#ffe9a8" color="#ffe9a8" /> moonbean</b>
        <div className="hidden gap-8 text-sm md:flex">
          <a href="#night">Moon Hours</a><a href="#menu">Menu</a><a href="#space">Space</a>
        </div>
        <a href="#visit" className="rounded-full bg-[#ffe9a8] px-4 py-2 text-sm font-bold text-black">Book</a>
      </nav>

      <div className="relative z-20">
        <section data-world="0" className={`${screen} !justify-end`}>
          <p style={{ color: accent }}>Slow coffee. Late nights.</p>
          <h1 className={`${title} max-w-lg`}><Letters text="The café for night owls." /></h1>
          <p className="mt-4 max-w-sm opacity-80">Specialty coffee, midnight desserts and a room made for long conversations.</p>
          <div className="mt-6 flex gap-3">
            <a href="#menu" className="rounded-full bg-white px-6 py-3 font-bold text-black">See menu</a>
            <a href="#visit" className="rounded-full border border-white px-6 py-3">Visit tonight</a>
          </div>
        </section>

        <Band words={["Fresh roasts", "Late nights", "Good talks"]} color="#ffe9a8" />

        <section data-world="1" className={`${screen} max-md:!justify-start`}>
          <p aria-hidden className="ghost display">AWAKE</p>
          <h2 className={`${title} max-w-xl`}><Letters text="Born after bedtime." /></h2>
          <p className="mt-5 max-w-sm text-lg">Most cafés close when your best ideas arrive. Moonbean stays up.</p>
          <div className="mt-8 flex gap-8">
            {[["16", "hours daily"], ["3", "signature pours"], ["1", "secret menu"]].map(([big, small]) => (
              <div key={small}><p className="display text-4xl font-black" style={{ color: accent }}>{big}</p><p className="text-sm">{small}</p></div>
            ))}
          </div>
        </section>

        <section data-world="2" className={`${screen} max-md:!justify-start md:items-end`}>
          <div className="max-w-md">
            <h2 className={title}><Letters text="Moon Hours" /></h2>
            <p className="mt-4 text-lg">After 9 PM the lights dim, the vinyl spins and a secret menu appears.</p>
            <div className="reveal"><div {...hover} className={`${glass} mt-6`}><b>Phones down, stories up</b><p className="mt-1 opacity-80">Share a phone-free table and dessert is on us.</p></div></div>
          </div>
        </section>

        <section id="night" data-world="3" className={screen}>
          <p aria-hidden className="ghost display">TONIGHT</p>
          <h2 className={title}><Letters text="One night here" /></h2>
          <div className="mt-8 max-w-xl space-y-4 border-l-2 pl-6" style={{ borderColor: accent }}>
            {night.map(([time, name, text]) => (
              <div key={time} className="reveal"><div {...hover} className={glass}>
                <p className="display font-black" style={{ color: accent }}>{time}</p>
                <h3 className="text-xl font-bold">{name}</h3><p className="opacity-80">{text}</p>
              </div></div>
            ))}
          </div>
        </section>

        <section data-world="4" className={screen}>
          <p aria-hidden className="ghost display">STAY</p>
          <h2 className={title}><Letters text="More than coffee" /></h2>
          <div className="reveal w-full"><div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
            {services.map(({ Icon, name, text }) => (
              <article key={name} {...hover} className={`${glass} md:min-h-52`}>
                <span className="pop inline-flex rounded-2xl bg-white/10 p-3" style={{ color: accent }}><Icon size={30} strokeWidth={1.6} /></span>
                <h3 className="display mt-4 text-sm font-bold md:text-lg">{name}</h3>
                <p className="mt-2 text-sm opacity-80">{text}</p>
              </article>
            ))}
          </div></div>
          <h3 className="display mt-12 text-xl font-bold">This week</h3>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {week.map(([day, event]) => (
              <div key={day} {...hover} className={glass}><b className="display" style={{ color: accent }}>{day}</b><p>{event}</p></div>
            ))}
          </div>
        </section>

        <section id="menu" data-world="5" className={`${screen} items-center`}>
          <h2 className={`${title} text-center`}><Letters text="Order by mood" /></h2>
          <div className="reveal w-full max-w-5xl"><div className="mt-8 grid gap-5 md:grid-cols-3">
            {drinks.map(([name, mood, price, color]) => (
              <article key={name} {...hover} className={glass}>
                <div className="h-64" style={{ background: `radial-gradient(circle, ${color}66, transparent 65%)` }}><Glass color={color} /></div>
                <p className="mt-2 text-sm" style={{ color }}>{mood}</p>
                <h3 className="display text-lg font-bold">{name}</h3>
                <a className="mt-4 flex items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-bold text-black" target="_blank" rel="noreferrer" href={wa(`Hi! I'd like to order ${name}.`)}>
                  <ShoppingBag size={16} /> Order {usd(price)}
                </a>
              </article>
            ))}
          </div></div>
        </section>

        <section className="relative px-6 py-16 md:px-20">
          <h2 className={title}><Letters text="The full menu" /></h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {menu.map(([group, items]) => (
              <div key={group} {...hover} className={glass}>
                <h3 className="display text-xl font-bold text-[#ffe9a8]">{group}</h3>
                <ul className="mt-4">
                  {items.map(([item, price]) => (
                    <li key={item} className="flex justify-between border-b border-white/15 py-4 transition-all hover:px-2 hover:text-[#ffe9a8]">
                      <span>{item}</span><b>{usd(price)}</b>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="space" data-world="6" className={screen}>
          <p aria-hidden className="ghost display">INSIDE</p>
          <h2 className={title}><Letters text="Take a look inside" /></h2>
          <div className="reveal w-full"><div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {gallery.map(([label, color], i) => (
              <article key={label} {...hover} className="fx group flex h-56 items-end rounded-3xl border border-white/20 p-4 font-bold md:h-auto md:aspect-[4/5]">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                  style={{ background: HAS_PHOTOS
                    ? `linear-gradient(transparent 55%, #000c), url(/gallery-${i + 1}.png) center/cover`
                    : `linear-gradient(160deg, ${color}, #120d24)` }} />
                <span className="relative transition-transform group-hover:-translate-y-2">{label}</span>
              </article>
            ))}
          </div></div>
        </section>

        <Band words={["Open till midnight", "Moon Hours at 9", "Open mic Fridays"]} color="#ff5fa2" flip />

        <section data-world="7" className={`${screen} items-center`}>
          <h2 className={title}><Letters text="Good to know" /></h2>
          <div className="mt-8 w-full max-w-2xl space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className={`${glass} group`}>
                <summary className="flex cursor-pointer list-none justify-between font-bold">{q}<Plus className="transition group-open:rotate-45" /></summary>
                <p className="mt-3 opacity-80">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="visit" data-world="8" className={`${screen} max-md:!justify-start md:items-end`}>
          <div className="max-w-md">
            <h2 className={title}><Letters text="See you after dark." /></h2>
            <p className="my-5 text-lg">Open daily, 8 AM to midnight.</p>
            <a className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-black" target="_blank" rel="noreferrer" href={wa("Hi Moonbean! I'd like to book a table.")}>
              <MessageCircle size={20} /> Book on WhatsApp
            </a>
          </div>
        </section>

        <footer className="overflow-hidden bg-[#0d0a24] px-6 pt-16 md:px-20">
          <div className="grid gap-8 md:grid-cols-3">
            <div><b className="text-[#ffe9a8]">Hours</b><p className="mt-2">Daily, 8 AM to midnight</p></div>
            <div className="flex flex-col items-start gap-2"><b className="text-[#ffe9a8]">Explore</b><a href="#menu">Menu</a><a href="#space">Space</a></div>
            <div>
              <b className="text-[#ffe9a8]">Website by Krishna Mistari</b>
              <p className="mt-2 text-sm opacity-70">Front-end websites and posters.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/studio" className="inline-flex items-center gap-2 rounded-full bg-[#ffe9a8] px-5 py-3 font-bold text-black">
                  My studio <ArrowUpRight size={18} />
                </Link>
                <a href={PORTFOLIO} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#ffe9a8] px-5 py-3 font-bold text-[#ffe9a8]">
                  My portfolio <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
          </div>
          <p className="mt-10 text-sm opacity-60">Demo concept. Moonbean is a fictional café.</p>
          <p aria-hidden className="display mt-6 text-center text-[13vw] font-black leading-none text-[#ffe9a8]">moonbean</p>
        </footer>
      </div>
    </main>
  );
}
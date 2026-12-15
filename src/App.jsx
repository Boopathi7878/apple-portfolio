import React, { useState, useEffect, useRef } from "react";
import {
  BookOpen,
  Gamepad2,
  Link2,
  Cpu,
  Share2,
  Globe,
  Mail,
  ChevronRight,
  FileText,
  Code2,
  Bot,
  CircuitBoard,
} from "lucide-react";
import { FaInstagram } from "react-icons/fa6";

/* ------------------------------------------------------------------ */
/*  PLACEHOLDER CONTENT — swap everything here for your own name,     */
/*  hobbies, projects and posts. `image` uses a placeholder service   */
/*  (picsum.photos) seeded by keyword — replace each with a real      */
/*  screenshot or photo of your project when you have one.            */
/* ------------------------------------------------------------------ */

const PROFILE = {
  name: "Boopathi K",
  tagline: "Social media, websites and hardware, handled for you.",
  bio: "I’m a developer working in AI, software, IoT and electronics. Tell me what your business needs and I’ll build it or run it.",
};
const HOBBIES = [
  { icon: Cpu, label: "AI & Machine Learning" },
  { icon: Code2, label: "Building Projects" },
  { icon: Bot, label: "AI & Robotics" },
  { icon: CircuitBoard, label: "IoT & Electronics" },
  { icon: Gamepad2, label: "Gaming" },
  { icon: BookOpen, label: "Learning & Exploring" },
];
// Form messages are delivered here through FormSubmit (formsubmit.co).
const CONTACT_EMAIL = "boopathikumarelect@gmail.com";

// Paste your profile link between the quotes. The Instagram button is not clickable while this is empty.
const INSTAGRAM_URL = "";

function InstagramLink({ className = "" }) {
  const Tag = INSTAGRAM_URL ? "a" : "span";
  const linkProps = INSTAGRAM_URL ? { href: INSTAGRAM_URL, target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <Tag {...linkProps} className={`inline-flex items-center gap-2 text-[#2B2B28] hover:underline ${className}`}>
      <FaInstagram size={20} aria-hidden="true" />
      See my Instagram profile
    </Tag>
  );
}

const gmailLink = (subject = "", body = "") =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const SERVICES = [
  {
    icon: Share2,
    title: "Social media handling",
    desc: "I plan, write and post for your accounts, so your pages stay active while you run your business.",
    includes: ["Monthly content calendar", "Captions for posts and reels", "Scheduling and posting", "Replies to comments and messages", "Monthly performance report"],
    work: [],
  },
  {
    icon: Globe,
    title: "Website development",
    desc: "Mobile-friendly websites and web apps, from a single landing page to a dashboard with a backend.",
    includes: ["Business and portfolio sites", "Web apps with React and FastAPI", "Dashboards and AI features", "Deployment and updates"],
    work: ["RetroTwin AI", "AI Study Assistant"],
  },
  {
    icon: CircuitBoard,
    title: "Hardware development",
    desc: "Working prototypes that bring electronics, sensors and software together.",
    includes: ["ESP32 and Raspberry Pi builds", "IoT sensor monitoring", "Self-hosted home or office servers", "Prototypes for small manufacturers"],
    work: ["Pi Home Server", "RetroTwin AI"],
  },
];

const POSTS = [
  {
    title: "My Journey into AI and Machine Learning",
    date: "2026-07-14",
    excerpt:
      "From learning Python and machine learning fundamentals to building real-world AI projects, here's how I'm developing my skills and what I'm learning along the way.",
  },
  {
    title: "Building a RAG System from Scratch",
    date: "2026-06-02",
    excerpt:
      "I built an AI study assistant that can understand uploaded documents and answer questions using Retrieval-Augmented Generation. Here's what I learned about embeddings, vector search, and LLMs.",
  },
  {
    title: "Building an AI Digital Twin for MSME Manufacturing",
    date: "2026-04-21",
    excerpt:
      "Exploring how IoT sensors, real-time monitoring, anomaly detection, and predictive maintenance can be combined to build a practical Industry 4.0 solution for small-scale manufacturing.",
  },
  {
    title: "What I Learned Building Projects with Python",
    date: "2026-02-09",
    excerpt:
      "Working on machine learning, data science, APIs, dashboards, and automation taught me that building projects is one of the fastest ways to turn programming concepts into real skills.",
  },
];

const NAV_ITEMS = ["Home", "Services", "Hobbies", "Blog", "Contact"];
const RAINBOW = ["#61BB46", "#FDB827", "#F5821F", "#E03A3E", "#963CBD", "#009DDC"];

/* ------------------------------------------------------------------ */
/*  Scroll-reveal hook — the "new Apple" fade/slide-up on scroll      */
/* ------------------------------------------------------------------ */

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function Reveal({ children, className = "", delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Rainbow apple-bite mark — an ORIGINAL silhouette (not Apple's      */
/*  trademarked logo geometry), striped in the classic 6-color way.   */
/* ------------------------------------------------------------------ */

function RainbowApple({ size = 28 }) {
  const id = useRef(`clip-${Math.random().toString(36).slice(2)}`).current;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="flex-shrink-0"
    >
      <defs>
        <clipPath id={id}>
          {/* original rounded apple-with-bite + leaf silhouette */}
          <path d="M33 14c-1 -4 2 -8 6 -9 1 3 -1 7 -4 8.5 -0.5 0.2 -1.3 0.4 -2 0.5z" />
          <path d="M32 20c6 0 9 4 12 4 3 0 5 -2 8 -2 4 0 9 3 9 11 0 12 -8 27 -14 27 -3 0 -4 -2 -7 -2s-4 2 -7 2c-6 0 -15 -13 -15 -26 0 -9 6 -13 10 -13 2 0 3 0.5 4 -1z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        {RAINBOW.map((c, i) => (
          <rect key={c} x="0" y={i * (64 / 6)} width="64" height={64 / 6 + 1} fill={c} />
        ))}
      </g>
    </svg>
  );
}

function TrafficLights() {
  return (
    <div className="flex gap-[6px]">
      <span className="w-[10px] h-[10px] rounded-full bg-[#E03A3E] border border-black/30" />
      <span className="w-[10px] h-[10px] rounded-full bg-[#FDB827] border border-black/30" />
      <span className="w-[10px] h-[10px] rounded-full bg-[#61BB46] border border-black/30" />
    </div>
  );
}

function SectionLabel({ n, children, dark = false }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <span
        className={`text-xs px-2 py-1 border-2 ${
          dark ? "border-[#F5F1E6] text-[#F5F1E6]" : "border-[#2B2B28] text-[#2B2B28]"
        }`}
        style={{ fontFamily: "'Space Mono', monospace" }}
      >
        {n}
      </span>
      <h2
        className={`text-2xl md:text-3xl ${dark ? "text-[#F5F1E6]" : "text-[#2B2B28]"}`}
        style={{ fontFamily: "'Silkscreen', monospace" }}
      >
        {children}
      </h2>
      <div
        className={`flex-1 h-[2px] opacity-40 ${
          dark
            ? "bg-[repeating-linear-gradient(90deg,#F5F1E6_0,#F5F1E6_4px,transparent_4px,transparent_8px)]"
            : "bg-[repeating-linear-gradient(90deg,#2B2B28_0,#2B2B28_4px,transparent_4px,transparent_8px)]"
        }`}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Menu bar — thin retro strip fixed at the very top ("old")          */
/*  + a floating frosted-glass pill nav beneath it ("new")             */
/* ------------------------------------------------------------------ */

function MenuBar({ active, onNav }) {
  return (
    <>
      {/* old: classic Mac OS menu bar */}
      <div className="sticky top-0 z-50 bg-[#F5F1E6] border-b-2 border-[#2B2B28]">
        <div className="max-w-6xl mx-auto px-4 h-9 flex items-center gap-4">
          <RainbowApple size={16} />
          <span
            className="text-[11px] text-[#2B2B28]/70"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            File&nbsp;&nbsp;Edit&nbsp;&nbsp;View&nbsp;&nbsp;Special
          </span>
          <span
            className="ml-auto text-[11px] text-[#2B2B28]/50 hidden sm:block"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            {new Date().toLocaleDateString(undefined, {
              weekday: "short",
              month: "short",
              day: "numeric",
            })}
          </span>
        </div>
      </div>

      {/* new: floating frosted glass nav */}
      <div className="sticky top-9 z-40 flex justify-center pointer-events-none">
        <div
          className="pointer-events-auto mt-3 flex items-center gap-3 sm:gap-6 px-4 sm:px-6 py-2.5 rounded-full border border-white/40"
          style={{
            background: "rgba(245,241,230,0.65)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
          }}
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              onClick={() => onNav(item.toLowerCase())}
              className={`text-sm transition-colors ${
                active === item.toLowerCase()
                  ? "text-[#2B2B28] font-medium"
                  : "text-[#2B2B28]/55 hover:text-[#2B2B28]"
              }`}
              style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero — modern Apple.com scale headline + retro CSS 3D computer     */
/* ------------------------------------------------------------------ */

function RetroComputer() {
  const wrapRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleMove(e) {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -14, y: px * 22 });
  }

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative mx-auto"
      style={{ width: 320, height: 320, perspective: "900px" }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transform: `rotateX(${14 + tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: "transform 0.2s ease-out",
        }}
      >
        {/* body */}
        <div
          className="absolute left-1/2 top-1/2 rounded-[28px]"
          style={{
            width: 230,
            height: 210,
            marginLeft: -115,
            marginTop: -105,
            background: "linear-gradient(180deg,#E9E2D2 0%,#D9D0BC 100%)",
            border: "2px solid #2B2B28",
            boxShadow: "0 34px 60px -12px rgba(0,0,0,0.4)",
          }}
        >
          {/* screen bezel */}
          <div
            className="absolute rounded-[15px]"
            style={{
              top: 18,
              left: 32,
              right: 32,
              height: 124,
              background: "#2B2B28",
              border: "2px solid #1a1a18",
            }}
          >
            <div
              className="absolute rounded-[9px] overflow-hidden"
              style={{
                top: 10,
                left: 10,
                right: 10,
                bottom: 10,
                background: "#BFE3D0",
              }}
            >
              {/* scanlines */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "repeating-linear-gradient(0deg, rgba(0,0,0,0.08) 0px, rgba(0,0,0,0.08) 1px, transparent 1px, transparent 3px)",
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
                {/* happy-face style boot glyph (original, simple geometric smiley) */}
                <svg width="26" height="26" viewBox="0 0 26 26">
                  <circle cx="13" cy="13" r="11" fill="none" stroke="#1F3B2C" strokeWidth="1.5" />
                  <circle cx="9" cy="11" r="1.4" fill="#1F3B2C" />
                  <circle cx="17" cy="11" r="1.4" fill="#1F3B2C" />
                  <path
                    d="M8 16c1.5 2 4 3 5 3s3.5 -1 5 -3"
                    stroke="#1F3B2C"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
                <span
                  className="blink-cursor text-[9px]"
                  style={{ fontFamily: "'Space Mono', monospace", color: "#1F3B2C" }}
                >
                  ready_
                </span>
              </div>
            </div>
          </div>
          {/* vents */}
          <div
            className="absolute flex gap-[3px]"
            style={{ bottom: 14, left: 32, right: 32, justifyContent: "center" }}
          >
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i} style={{ width: 2, height: 8, background: "#2B2B28", opacity: 0.35 }} />
            ))}
          </div>
          {/* rainbow badge on the case */}
          <div className="absolute" style={{ bottom: 8, right: 14 }}>
            <RainbowApple size={16} />
          </div>
        </div>

        {/* keyboard */}
        <div
          className="absolute left-1/2 top-1/2 rounded-[10px]"
          style={{
            width: 250,
            height: 74,
            marginLeft: -125,
            marginTop: 64,
            background: "linear-gradient(180deg,#E9E2D2 0%,#D2C8B2 100%)",
            border: "2px solid #2B2B28",
            transform: "translateZ(-10px) rotateX(-4deg)",
            boxShadow: "0 24px 34px -10px rgba(0,0,0,0.32)",
          }}
        >
          <div className="grid grid-cols-10 gap-[3px] p-2" style={{ height: "100%" }}>
            {Array.from({ length: 30 }).map((_, i) => (
              <span key={i} className="rounded-[2px]" style={{ background: "#2B2B28", opacity: 0.15 }} />
            ))}
          </div>
        </div>

        {/* floppy disk resting beside the machine */}
        <div
          className="absolute rounded-[3px]"
          style={{
            width: 34,
            height: 34,
            left: "72%",
            top: "62%",
            background: "#2B2B28",
            transform: "translateZ(6px) rotate(-8deg)",
            boxShadow: "0 10px 16px -4px rgba(0,0,0,0.4)",
          }}
        >
          <div
            className="absolute"
            style={{ top: 4, left: 4, right: 4, height: 12, background: "#D9D0BC", borderRadius: 1 }}
          />
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="max-w-6xl mx-auto px-4 pt-20 pb-24 md:pt-28 md:pb-32 text-center">
      <div
        className="inline-flex items-center gap-2 text-xs px-3 py-1 mb-8 border-2 border-[#2B2B28] text-[#2B2B28] rounded-full"
        style={{ fontFamily: "'Space Mono', monospace" }}
      >
        <span className="w-2 h-2 rounded-full bg-[#61BB46]" />
        System status: online
      </div>
      <h1
        className="text-5xl md:text-8xl leading-[1.02] text-[#2B2B28] mb-6 tracking-tight"
        style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", fontWeight: 700 }}
      >
        {PROFILE.name}
      </h1>
      <p
        className="text-lg md:text-xl text-[#2B2B28]/70 mb-3 max-w-2xl mx-auto"
        style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
      >
        {PROFILE.tagline}
      </p>
      <p className="text-[#2B2B28]/55 leading-relaxed max-w-xl mx-auto mb-10">{PROFILE.bio}</p>
      <div className="flex items-center justify-center gap-3 mb-16">
        <a
          href="#services"
          className="px-6 py-3 bg-[#2B2B28] text-[#F5F1E6] text-sm rounded-full hover:opacity-85 transition-opacity"
          style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
        >
          See services
        </a>
        <a
          href="#contact"
          className="px-6 py-3 text-sm rounded-full border-2 border-[#2B2B28] text-[#2B2B28] hover:bg-[#2B2B28] hover:text-[#F5F1E6] transition-colors"
          style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
        >
          Start a project
        </a>
      </div>
      <div className="-mt-12 mb-12">
        <InstagramLink className="px-5 py-2.5 rounded-full border-2 border-[#2B2B28] text-sm" />
      </div>
      <RetroComputer />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Hobbies — desktop icon grid ("old")                                */
/* ------------------------------------------------------------------ */

function Hobbies() {
  return (
    <section id="hobbies" className="scroll-mt-24 max-w-6xl mx-auto px-4 py-16 md:py-20">
      <Reveal>
        <SectionLabel n="02">Hobbies</SectionLabel>
      </Reveal>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {HOBBIES.map(({ icon: Icon, label }, i) => (
          <Reveal key={label} delay={i * 0.05}>
            <div className="group flex flex-col items-center gap-2 p-4 border-2 border-transparent hover:border-[#2B2B28] rounded-2xl transition-colors cursor-default">
              <div
                className="w-14 h-14 flex items-center justify-center rounded-2xl border-2 border-[#2B2B28] group-hover:-translate-y-1 transition-transform"
                style={{ background: RAINBOW[i % RAINBOW.length] + "22" }}
              >
                <Icon size={24} color="#2B2B28" strokeWidth={1.75} />
              </div>
              <span
                className="text-xs text-center text-[#2B2B28]"
                style={{ fontFamily: "'Space Mono', monospace" }}
              >
                {label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Services — each one in a classic desktop window                   */
/* ------------------------------------------------------------------ */

function Services({ onEnquire }) {
  return (
    <section id="services" className="scroll-mt-24 bg-[#2B2B28] py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal>
          <SectionLabel n="01" dark>Services</SectionLabel>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {SERVICES.map(({ icon: Icon, title, desc, includes, work }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <article className="h-full flex flex-col rounded-2xl overflow-hidden bg-[#F5F1E6]">
                <div className="flex items-center px-4 py-3 bg-[#E9E2D2] border-b-2 border-[#2B2B28]">
                  <TrafficLights />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <Icon size={36} strokeWidth={1.5} color="#2B2B28" className="mb-4" />
                  <h3 className="text-xl font-bold text-[#2B2B28] mb-2">{title}</h3>
                  <p className="text-sm text-[#2B2B28]/70 leading-relaxed mb-4">{desc}</p>
                  <ul className="list-disc pl-4 space-y-1 text-sm text-[#2B2B28] mb-5">
                    {includes.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <div className="mt-auto">
                    {title === "Social media handling" && (
                      <InstagramLink className="text-sm mb-4" />
                    )}
                    {work.length > 0 && (
                      <p className="text-xs text-[#2B2B28]/60 mb-4">Built before: {work.join(", ")}</p>
                    )}
                    <button
                      onClick={() => onEnquire(title)}
                      className="w-full py-3 rounded-full bg-[#2B2B28] text-[#F5F1E6] text-sm hover:opacity-85"
                    >
                      Enquire about this
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ service, setService }) {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, service, _subject: `${service} enquiry from ${data.name}`, _template: "table" }),
      });
      const result = await res.json();
      if (!res.ok || String(result.success) !== "true") throw new Error(result.message);
      form.reset();
      setMessage("");
      setStatus("sent");
    } catch (err) {
      console.error("Contact form:", err);
      setStatus("error");
    }
  }

  function copyEmail() {
    navigator.clipboard?.writeText(CONTACT_EMAIL).then(() => setCopied(true)).catch(() => {});
  }

  const field = "w-full rounded-xl border-2 border-[#2B2B28] bg-[#F5F1E6] px-4 py-3 text-sm text-[#2B2B28]";

  return (
    <section id="contact" className="scroll-mt-24 max-w-2xl mx-auto px-4 pb-24">
      <SectionLabel n="04">Contact</SectionLabel>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" required autoComplete="name" placeholder="Your name" aria-label="Your name" className={field} />
        <input name="email" type="email" required autoComplete="email" placeholder="Your email, so I can reply" aria-label="Your email" className={field} />
        <select value={service} onChange={(e) => setService(e.target.value)} aria-label="Service" className={field}>
          {SERVICES.map((s) => <option key={s.title}>{s.title}</option>)}
        </select>
        <textarea name="details" required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="What do you need, and by when?" aria-label="Project details" className={field} />
        {/* spam trap: people never see or fill this */}
        <input name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
        <button type="submit" disabled={status === "sending"} className="px-6 py-3 rounded-full bg-[#2B2B28] text-[#F5F1E6] text-sm disabled:opacity-50">
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p role="status" className="text-sm text-[#2B2B28]">
          {status === "sent" && "Message sent. I’ll reply to your email."}
          {status === "error" && "Your message wasn’t sent. Please use one of the options below."}
        </p>
      </form>

      <div className="mt-6 text-sm text-[#2B2B28] space-y-2">
        <p className="break-all">Or email me at {CONTACT_EMAIL}</p>
        <div className="flex flex-wrap gap-4 underline">
          <a href={gmailLink(`${service} enquiry`, message)} target="_blank" rel="noopener noreferrer">Write in Gmail</a>
          <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${service} enquiry`)}&body=${encodeURIComponent(message)}`}>Use my mail app</a>
          <button type="button" onClick={copyEmail} className="underline">{copied ? "Copied" : "Copy address"}</button>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Blog — directory listing style ("old")                             */
/* ------------------------------------------------------------------ */

function Blog() {
  return (
    <section id="blog" className="scroll-mt-24 max-w-6xl mx-auto px-4 py-16 md:py-24">
      <Reveal>
        <SectionLabel n="03">Blog</SectionLabel>
      </Reveal>
      <Reveal>
        <div className="border-2 border-[#2B2B28] rounded-2xl overflow-hidden">
          <div
            className="grid grid-cols-[1fr_auto] sm:grid-cols-[24px_1fr_100px] gap-3 px-4 py-2 border-b-2 border-[#2B2B28] bg-[#E9E2D2] text-[10px] uppercase tracking-wide text-[#2B2B28]/60"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            <span className="hidden sm:block" />
            <span>Name</span>
            <span className="text-right">Date</span>
          </div>
          {POSTS.map((post, i) => (
            <a
              key={post.title}
              href="#"
              className={`grid grid-cols-[1fr_auto] sm:grid-cols-[24px_1fr_100px] gap-3 px-4 py-4 items-start hover:bg-[#E9E2D2]/60 transition-colors ${
                i !== POSTS.length - 1 ? "border-b-2 border-[#2B2B28]/20" : ""
              }`}
            >
              <FileText size={16} className="hidden sm:block mt-1 text-[#2B2B28]/50" />
              <div>
                <div className="text-sm text-[#2B2B28] mb-1" style={{ fontFamily: "'Space Mono', monospace" }}>
                  {post.title}
                </div>
                <p className="text-xs text-[#2B2B28]/60 leading-relaxed max-w-lg">{post.excerpt}</p>
              </div>
              <span
                className="text-xs text-[#2B2B28]/50 text-right whitespace-nowrap"
                style={{ fontFamily: "'Space Mono', monospace" }}
              >
                {post.date}
              </span>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Footer                                                              */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="border-t-2 border-[#2B2B28] bg-[#E9E2D2]">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <RainbowApple size={16} />
          <span className="text-xs text-[#2B2B28]/70" style={{ fontFamily: "'Space Mono', monospace" }}>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <InstagramLink className="text-xs" />
          <a href="https://github.com/Boopathi7878" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-[#2B2B28]/60 hover:text-[#2B2B28]">
            <Link2 size={18} />
          </a>
          <a href="#contact" aria-label="Contact me" className="text-[#2B2B28]/60 hover:text-[#2B2B28]">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  App                                                                 */
/* ------------------------------------------------------------------ */

export default function App() {
  const [active, setActive] = useState("home");
  const [service, setService] = useState(SERVICES[0].title);

  useEffect(() => {
    function onScroll() {
      const sections = NAV_ITEMS.map((n) => n.toLowerCase());
      let current = sections[0];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atBottom ? "contact" : current);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleNav(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  function handleEnquire(title) {
    setService(title);
    handleNav("contact");
  }

  return (
    <div
      className="min-h-screen w-full bg-[#F5F1E6]"
      style={{
        backgroundImage: "radial-gradient(circle, rgba(43,43,40,0.06) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Silkscreen:wght@400;700&family=Space+Mono:wght@400;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        @keyframes blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .blink-cursor {
          animation: blink 1s steps(1) infinite;
        }
      `}</style>

      <MenuBar active={active} onNav={handleNav} />
      <Hero />
      <Services onEnquire={handleEnquire} />
      <Hobbies />
      <Blog />
      <Contact service={service} setService={setService} />
      <Footer />
    </div>
  );
}

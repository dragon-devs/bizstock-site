"use client";

import React, {useEffect, useState} from "react";
import {AnimatePresence, motion} from "framer-motion";
import {
  Bot,
  Building2,
  Check,
  CloudUpload,
  FlaskConical,
  Laptop,
  LayoutPanelTop,
  Lock,
  Mic,
  ScanLine,
  Sparkles,
} from "lucide-react";
import {GoogleDriveIcon} from "@/components/google-drive-icon";
import {APP_VERSION} from "@/lib/site";

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

const useTypewriter = (text: string, speed = 45, startDelay = 300) => {
  const [out, setOut] = useState("");
  useEffect(() => {
    let i = 0;
    let timer: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      timer = setInterval(() => {
        i += 1;
        setOut(text.slice(0, i));
        if (i >= text.length) clearInterval(timer);
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [text, speed, startDelay]);
  return out;
};

const Stage = ({children}: { children: React.ReactNode }) => (
  <motion.div
    initial={{opacity: 0, y: 16, scale: 0.98}}
    animate={{opacity: 1, y: 0, scale: 1}}
    exit={{opacity: 0, y: -16, scale: 0.98}}
    transition={{duration: 0.35}}
    className="absolute inset-0 p-4 sm:p-6 flex flex-col"
  >
    {children}
  </motion.div>
);

/* ------------------------------------------------------------------ */
/* Demos                                                               */
/* ------------------------------------------------------------------ */

const AssistantDemo = () => {
  const question = "How were sales today?";
  const typed = useTypewriter(question);
  const done = typed.length === question.length;
  const bars = [38, 52, 44, 61, 57, 72, 90];

  return (
    <Stage>
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
        <Bot className="w-4 h-4 text-primary"/> Assistant
        <span className="ml-auto flex items-center gap-1">
          <motion.span
            className="w-2 h-2 rounded-full bg-rose-500"
            animate={{scale: [1, 1.5, 1], opacity: [1, 0.5, 1]}}
            transition={{repeat: Infinity, duration: 1.2}}
          />
          <Mic className="w-3.5 h-3.5"/> English · اردو · Roman Urdu
        </span>
      </div>

      <div className="self-end max-w-[85%] rounded-2xl rounded-br-md bg-primary text-primary-foreground px-4 py-2 text-sm min-h-9">
        {typed}
        {!done && <span className="inline-block w-0.5 h-4 bg-primary-foreground/80 ml-0.5 align-middle animate-pulse"/>}
      </div>

      {done && (
        <motion.div
          initial={{opacity: 0, y: 10}}
          animate={{opacity: 1, y: 0}}
          transition={{delay: 0.3}}
          className="mt-4 max-w-[95%] rounded-2xl rounded-bl-md bg-muted px-4 py-3 text-sm"
        >
          <p>Sales are up <b className="text-emerald-600">18%</b> on yesterday — 42 bills so far.</p>
          <div className="grid grid-cols-3 gap-2 mt-3">
            {[
              ["Sales", "Rs 86,400"],
              ["Bills", "42"],
              ["Profit", "Rs 14,250"],
            ].map(([label, value], i) => (
              <motion.div
                key={label}
                initial={{opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                transition={{delay: 0.6 + i * 0.15}}
                className="rounded-xl bg-background p-2 border"
              >
                <div className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</div>
                <div className="font-mono font-semibold text-xs sm:text-sm whitespace-nowrap">{value}</div>
              </motion.div>
            ))}
          </div>
          <div className="flex items-end gap-1.5 h-16 mt-3">
            {bars.map((h, i) => (
              <motion.div
                key={i}
                className={`flex-1 rounded-t-[4px] ${i === bars.length - 1 ? "bg-primary" : "bg-primary/30"}`}
                initial={{height: 0}}
                animate={{height: `${h}%`}}
                transition={{delay: 1 + i * 0.08, duration: 0.5}}
              />
            ))}
          </div>
        </motion.div>
      )}
    </Stage>
  );
};

const ReadBillDemo = () => {
  const rows = [
    {name: "Panadol 500MG TAB", qty: "10", cost: "Rs 1,200", tag: "Matched"},
    {name: "Augmentin 625MG TAB", qty: "6", cost: "Rs 3,480", tag: "Matched"},
    {name: "Brufen 100MG SYP", qty: "12", cost: "Rs 1,560", tag: "New item"},
  ];
  return (
    <Stage>
      <div className="grid grid-cols-[56px_1fr] sm:grid-cols-[120px_1fr] gap-3 sm:gap-4 h-full">
        {/* The paper bill being scanned */}
        <div className="relative rounded-[10px] bg-white border shadow-sm p-2 overflow-hidden self-start h-36 sm:h-48">
          <div className="h-2 w-2/3 bg-slate-300 rounded mb-2"/>
          {Array.from({length: 9}).map((_, i) => (
            <div key={i} className="h-1.5 bg-slate-200 rounded mb-2" style={{width: `${60 + ((i * 17) % 40)}%`}}/>
          ))}
          <motion.div
            className="absolute left-0 right-0 h-8 bg-gradient-to-b from-transparent via-primary/40 to-transparent"
            initial={{top: "-15%"}}
            animate={{top: ["-15%", "100%"]}}
            transition={{duration: 1.6, repeat: Infinity, ease: "linear"}}
          />
        </div>

        <div className="flex flex-col gap-2 min-w-0">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <ScanLine className="w-4 h-4 text-primary"/> Reading supplier bill…
          </div>
          {rows.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{opacity: 0, x: 20}}
              animate={{opacity: 1, x: 0}}
              transition={{delay: 0.6 + i * 0.7}}
              className="flex items-center gap-2 rounded-xl border bg-background px-3 py-2 text-xs sm:text-sm"
            >
              <span className="truncate flex-1 font-medium">{r.name}</span>
              <span className="font-mono text-muted-foreground hidden min-[400px]:inline">×{r.qty}</span>
              <span className="font-mono hidden sm:inline whitespace-nowrap">{r.cost}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] whitespace-nowrap ${r.tag === "Matched" ? "bg-emerald-500/15 text-emerald-600" : "bg-amber-500/15 text-amber-600"}`}
              >
                {r.tag}
              </span>
            </motion.div>
          ))}
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{delay: 2.9}}
            className="mt-auto flex items-center gap-2 text-xs text-emerald-600"
          >
            <Check className="w-4 h-4"/> Purchase filled in — review and save.
          </motion.div>
        </div>
      </div>
    </Stage>
  );
};

const DriveDemo = () => {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setPct((p) => (p >= 100 ? 100 : p + 4)), 70);
    return () => clearInterval(t);
  }, []);
  const done = pct >= 100;

  return (
    <Stage>
      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        <div className="flex items-center gap-3 sm:gap-6 w-full max-w-md">
          <div className="flex flex-col items-center gap-1 text-xs text-muted-foreground">
            <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
              <Laptop className="w-7 h-7 text-foreground"/>
            </div>
            Your shop
          </div>

          {/* Packets travelling to Drive */}
          <div className="relative flex-1 h-1 rounded-full bg-muted overflow-visible">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute -top-1.5 w-4 h-4 rounded-[4px] bg-primary/80"
                initial={{left: "0%", opacity: 0}}
                animate={{left: ["0%", "92%"], opacity: [0, 1, 1, 0]}}
                transition={{duration: 1.4, delay: i * 0.45, repeat: done ? 0 : Infinity, ease: "easeInOut"}}
              />
            ))}
          </div>

          <div className="flex flex-col items-center gap-1 text-xs text-muted-foreground">
            <motion.div
              className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center"
              animate={done ? {scale: [1, 1.15, 1]} : {}}
              transition={{duration: 0.4}}
            >
              <GoogleDriveIcon className="w-7 h-7"/>
            </motion.div>
            Google Drive
          </div>
        </div>

        <div className="w-full max-w-md">
          <div className="flex justify-between text-xs mb-1">
            <span className="flex items-center gap-1"><CloudUpload className="w-3.5 h-3.5"/> Bizstock Backups</span>
            <span className="font-mono">{pct}%</span>
          </div>
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <motion.div className="h-full bg-gradient-to-r from-blue-500 via-emerald-500 to-amber-400"
                        style={{width: `${pct}%`}}/>
          </div>
        </div>

        <AnimatePresence>
          {done && (
            <motion.div
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              className="flex items-center gap-2 rounded-full border bg-background px-4 py-2 text-xs sm:text-sm shadow-sm"
            >
              <Check className="w-4 h-4 text-emerald-600"/> Copy saved
              <span className="text-muted-foreground flex items-center gap-1">
                · <Lock className="w-3 h-3"/> locked with your licence key
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Stage>
  );
};

const TabsDemo = () => {
  const tabs = ["POS", "INV-1-105", "Reports", "Customers"];
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % tabs.length), 1100);
    return () => clearInterval(t);
  }, [tabs.length]);

  return (
    <Stage>
      <div className="flex items-end gap-1 border-b">
        {tabs.map((tab, i) => (
          <motion.div
            key={tab}
            initial={{opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: i * 0.2}}
            className={`relative px-2 sm:px-3 py-1.5 text-xs rounded-t-[8px] whitespace-nowrap ${i === active ? "bg-background border border-b-0 font-medium" : "text-muted-foreground"}`}
          >
            {tab}
            {i === active && (
              <motion.div layoutId="tab-underline" className="absolute left-2 right-2 -bottom-px h-0.5 bg-primary"/>
            )}
          </motion.div>
        ))}
        <span className="px-2 pb-1.5 text-muted-foreground text-sm">+</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{opacity: 0, x: 12}}
          animate={{opacity: 1, x: 0}}
          exit={{opacity: 0, x: -12}}
          transition={{duration: 0.25}}
          className="flex-1 grid grid-cols-3 gap-2 pt-4"
        >
          {Array.from({length: 6}).map((_, i) => (
            <div key={i} className={`rounded-xl bg-muted ${i === 0 ? "col-span-2 row-span-2" : ""}`}/>
          ))}
        </motion.div>
      </AnimatePresence>
      <p className="text-xs text-muted-foreground pt-3">
        Ctrl + T for a new tab — every screen stays exactly where you left it.
      </p>
    </Stage>
  );
};

const OrgDemo = () => {
  const shops = [
    {name: "Main Bazaar", x: 19, sales: "Rs 1.2M"},
    {name: "Mall Road", x: 50, sales: "Rs 860K"},
    {name: "Airport", x: 83, sales: "Rs 540K"},
  ];
  return (
    <Stage>
      <div className="relative flex-1 min-h-56">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {shops.map((s) => (
            <motion.line
              key={s.name}
              x1="50" y1="22" x2={s.x} y2="72"
              stroke="currentColor"
              className="text-primary/50"
              strokeWidth="0.6"
              strokeDasharray="2 2"
              initial={{pathLength: 0}}
              animate={{pathLength: 1, strokeDashoffset: [0, -8]}}
              transition={{pathLength: {duration: 0.8}, strokeDashoffset: {repeat: Infinity, duration: 1, ease: "linear"}}}
            />
          ))}
        </svg>
        <div className="absolute left-1/2 top-[22%] -translate-x-1/2 -translate-y-1/2">
          <motion.div
            initial={{scale: 0}}
            animate={{scale: 1}}
            className="w-14 h-14 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-lg"
          >
            <Building2 className="w-7 h-7"/>
          </motion.div>
        </div>
        <span className="absolute left-1/2 top-[22%] mt-9 -translate-x-1/2 text-xs font-medium whitespace-nowrap">
          Head office
        </span>
        {shops.map((s, i) => (
          <div
            key={s.name}
            className="absolute top-[72%] -translate-x-1/2 -translate-y-1/2"
            style={{left: `${s.x}%`}}
          >
            <motion.div
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{delay: 0.5 + i * 0.2}}
              className="flex flex-col items-center rounded-xl border bg-background px-2 py-1.5 text-center"
            >
              <span className="text-[11px] font-medium whitespace-nowrap">{s.name}</span>
              <span className="font-mono text-[11px] text-emerald-600 whitespace-nowrap">{s.sales}</span>
            </motion.div>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">Each shop keeps its own books, staff and prices.</p>
    </Stage>
  );
};

const LabDemo = () => {
  const visits = [
    {patient: "Ayesha K.", test: "CBC · LFT", by: "Dr. Imran"},
    {patient: "Bilal R.", test: "Chest X-Ray", by: "Walk-in"},
    {patient: "Sana M.", test: "Lipid Profile", by: "Dr. Hina"},
  ];
  const [signed, setSigned] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSigned((s) => Math.min(s + 1, visits.length)), 900);
    return () => clearInterval(t);
  }, [visits.length]);

  return (
    <Stage>
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
        <FlaskConical className="w-4 h-4 text-primary"/> Reception register — today
      </div>
      <div className="flex flex-col gap-2">
        {visits.map((v, i) => (
          <motion.div
            key={v.patient}
            initial={{opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: i * 0.15}}
            className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_1fr_auto] items-center gap-2 rounded-xl border bg-background px-3 py-2 text-xs sm:text-sm"
          >
            <div className="min-w-0">
              <div className="font-medium truncate">{v.patient}</div>
              <div className="text-muted-foreground truncate sm:hidden">{v.test}</div>
            </div>
            <div className="hidden sm:block text-muted-foreground truncate">{v.test} · {v.by}</div>
            <motion.span
              layout
              className={`rounded-full px-2 py-0.5 text-[10px] whitespace-nowrap ${i < signed ? "bg-emerald-500/15 text-emerald-600" : "bg-amber-500/15 text-amber-600"}`}
            >
              {i < signed ? "Report signed" : "Pending"}
            </motion.span>
          </motion.div>
        ))}
      </div>
      <p className="mt-auto text-xs text-muted-foreground">Results print with normal ranges beside every value.</p>
    </Stage>
  );
};

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

const FEATURES = [
  {
    id: "assistant",
    icon: Bot,
    title: "AI Assistant",
    text: "Ask your business anything — by typing or out loud — and get answers from your own records, with the figures laid out.",
    Demo: AssistantDemo,
  },
  {
    id: "read-bill",
    icon: ScanLine,
    title: "Read a supplier bill",
    text: "Snap a photo or pick the PDF — the purchase fills itself in, every line matched to the item you stock.",
    Demo: ReadBillDemo,
  },
  {
    id: "drive",
    icon: CloudUpload,
    title: "Google Drive backup",
    text: "Connect your own Google account and your newest backup is copied there every day, locked with your licence key.",
    Demo: DriveDemo,
  },
  {
    id: "tabs",
    icon: LayoutPanelTop,
    title: "Work in tabs",
    text: "Keep the till, an invoice and a report open side by side — like your browser, on desktop and phone.",
    Demo: TabsDemo,
  },
  {
    id: "org",
    icon: Building2,
    title: "Many shops, one head office",
    text: "Group your branches under one organization and open any of them from the same computer.",
    Demo: OrgDemo,
  },
  {
    id: "labs",
    icon: FlaskConical,
    title: "Labs & X-Ray centres",
    text: "Register visits, track referral commission and print signed lab reports with normal ranges.",
    Demo: LabDemo,
  },
];

const CYCLE_MS = 7000;

export const WhatsNewSection = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % FEATURES.length), CYCLE_MS);
    return () => clearTimeout(t);
  }, [active, paused]);

  const {Demo} = FEATURES[active];

  return (
    <section id="whats-new" className="py-16 sm:py-20 px-4 scroll-mt-20">
      <motion.div
        className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        initial={{opacity: 0, y: 20}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true}}
        transition={{duration: 0.6}}
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border bg-background/70 px-3 py-1 text-xs font-medium">
          <Sparkles className="w-3.5 h-3.5 text-amber-500"/> New in v{APP_VERSION}
        </span>
        <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight">See what&apos;s new in Bizstock</h2>
        <p className="mt-4 text-base sm:text-lg text-muted-foreground">
          The biggest updates of the year — watch each one in action.
        </p>
      </motion.div>

      <div
        className="grid lg:grid-cols-[minmax(0,22rem)_1fr] gap-4 sm:gap-6"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Feature picker: 2-up chips on a phone, a list with a progress bar from lg up */}
        <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 sm:gap-3 order-2 lg:order-1">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            const isActive = i === active;
            return (
              <button
                key={f.id}
                onClick={() => setActive(i)}
                className={`relative overflow-hidden text-left rounded-2xl border p-3 sm:p-4 transition-colors ${isActive ? "bg-background shadow-lg shadow-blue-500/10 border-primary/40" : "bg-background/40 hover:bg-background/70"}`}
              >
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 ${isActive ? "text-primary" : "text-muted-foreground"}`}/>
                  <span className="font-semibold text-sm sm:text-base leading-tight">{f.title}</span>
                </div>
                <p className={`hidden lg:block text-sm text-muted-foreground mt-2 ${isActive ? "" : "line-clamp-1"}`}>
                  {f.text}
                </p>
                {isActive && !paused && (
                  <motion.div
                    key={`bar-${active}`}
                    className="absolute bottom-0 left-0 h-0.5 bg-primary"
                    initial={{width: "0%"}}
                    animate={{width: "100%"}}
                    transition={{duration: CYCLE_MS / 1000, ease: "linear"}}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* The stage */}
        <div className="order-1 lg:order-2 lg:sticky lg:top-24 lg:self-start">
          <div className="relative rounded-3xl border bg-background/80 shadow-xl shadow-blue-500/10 overflow-hidden">
            <div className="flex items-center gap-1.5 px-4 py-2.5 border-b bg-muted/40">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400"/>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400"/>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"/>
              <span className="ml-3 text-xs text-muted-foreground truncate">{FEATURES[active].title}</span>
            </div>
            <div className="relative h-[20rem] sm:h-[24rem]">
              <AnimatePresence mode="wait">
                <Demo key={FEATURES[active].id}/>
              </AnimatePresence>
            </div>
          </div>
          <p className="lg:hidden mt-3 text-sm text-muted-foreground text-center px-2">{FEATURES[active].text}</p>
        </div>
      </div>
    </section>
  );
};

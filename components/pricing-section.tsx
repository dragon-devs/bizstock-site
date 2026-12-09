'use client';

import {animate, motion, useInView} from "framer-motion";
import {ArrowRight, Bot, Building2, CheckCircle2, Download, MessageCircle, Sparkles} from "lucide-react";
import Link from "next/link";
import React, {useEffect, useRef, useState} from "react";
import {Button} from "@/components/ui/button";
import {GoogleDriveIcon} from "@/components/google-drive-icon";
import {DOWNLOAD_WINDOWS, ENTERPRISE_CONTACT, TRIAL_DAYS} from "@/lib/site";

const BUSINESS_PRICE = 2500;

/** Counts up to `to` the first time it scrolls into view. */
const CountUp = ({to}: { to: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, {once: true});
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {duration: 1.2, ease: "easeOut", onUpdate: (v) => setValue(Math.round(v))});
    return () => controls.stop();
  }, [inView, to]);
  return <span ref={ref}>{value.toLocaleString("en-US")}</span>;
};

type Plan = {
  name: string;
  tagline: string;
  price: React.ReactNode;
  period?: string;
  features: React.ReactNode[];
  cta: { label: string; href: string; icon: React.ElementType };
  highlight?: boolean;
  icon: React.ElementType;
};

const plans: Plan[] = [
  {
    name: "Free Trial",
    icon: Sparkles,
    tagline: "Try every feature on your own shop — no card needed.",
    price: <>Rs <span className="font-mono">0</span></>,
    period: `for ${TRIAL_DAYS} days`,
    features: [
      "Every feature unlocked",
      "POS, inventory, invoices & reports",
      "Starter AI Assistant credits",
      "Keep your data when you upgrade",
    ],
    cta: {label: "Download & start trial", href: DOWNLOAD_WINDOWS, icon: Download},
  },
  {
    name: "Business",
    icon: Building2,
    tagline: "Everything a growing shop needs, with your data safe off-site.",
    price: <>Rs <span className="font-mono"><CountUp to={BUSINESS_PRICE}/></span></>,
    period: "/ month",
    highlight: true,
    features: [
      <span key="drive" className="flex items-center gap-1.5 font-medium">
        Google Drive backup — connect your own account
        <GoogleDriveIcon className="w-4 h-4 shrink-0"/>
      </span>,
      <span key="ai" className="flex items-center gap-1.5 font-medium">
        Extra AI Assistant credits included
        <Bot className="w-4 h-4 shrink-0 text-primary"/>
      </span>,
      "Read supplier bills into purchases",
      "POS, inventory, batches & expiry",
      "Customer & supplier ledgers, cash & bank",
      "WhatsApp invoices, receipts & 50+ reports",
      "Windows & Android, free updates",
      "Support on WhatsApp",
    ],
    cta: {label: "Start free trial", href: DOWNLOAD_WINDOWS, icon: ArrowRight},
  },
  {
    name: "Enterprise",
    icon: MessageCircle,
    tagline: "For chains, distributors and head offices with many branches.",
    price: "Let's talk",
    features: [
      "Everything in Business",
      "Multiple shops under one head office",
      "More devices & branches",
      "Higher AI Assistant credit volume",
      "Data migration & on-site onboarding",
      "Priority support & a custom deal",
    ],
    cta: {label: "Contact us for a deal", href: ENTERPRISE_CONTACT, icon: MessageCircle},
  },
];

export const PricingSection = () => {
  return (
    <section id="pricing" className="py-16 sm:py-20 px-4 scroll-mt-20">
      <motion.div
        className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        initial={{opacity: 0, y: 20}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true}}
        transition={{duration: 0.6}}
      >
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground">Simple, honest pricing</h2>
        <p className="mt-4 text-base sm:text-lg text-muted-foreground">
          One plan for your shop, now with Google Drive backup and more AI Assistant credits.
          Bigger operation? We&apos;ll build a deal around you.
        </p>
      </motion.div>

      <div className="grid gap-6 md:gap-5 md:grid-cols-3 items-stretch max-w-6xl mx-auto pt-3">
        {plans.map((plan, i) => {
          const Icon = plan.icon;
          const CtaIcon = plan.cta.icon;
          const external = plan.cta.href.startsWith("https://wa.me");
          return (
            <motion.div
              key={plan.name}
              initial={{opacity: 0, y: 30}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: "-60px"}}
              transition={{delay: i * 0.12, duration: 0.5}}
              whileHover={{y: -6}}
              className={`relative flex flex-col rounded-3xl p-6 sm:p-7 border bg-background transition-shadow ${
                plan.highlight
                  ? "order-first md:order-none border-primary border-2 shadow-2xl shadow-blue-500/25 md:-my-3"
                  : "hover:shadow-xl hover:shadow-blue-500/10"
              }`}
            >
              {plan.highlight && (
                <>
                  <motion.div
                    className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0"
                    animate={{opacity: [0.2, 0.8, 0.2]}}
                    transition={{duration: 3, repeat: Infinity}}
                  />
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary text-primary-foreground px-4 py-1 text-xs font-semibold whitespace-nowrap">
                    Most popular · New perks
                  </div>
                </>
              )}

              <div className="relative flex items-center gap-2">
                <Icon className="w-5 h-5 text-primary"/>
                <h3 className="text-xl font-bold">{plan.name}</h3>
              </div>
              <p className="relative mt-2 text-sm text-muted-foreground min-h-10">{plan.tagline}</p>

              <div className="relative mt-5 flex items-baseline gap-2 flex-wrap">
                <span className="text-4xl font-bold tracking-tight">{plan.price}</span>
                {plan.period && <span className="text-sm text-muted-foreground">{plan.period}</span>}
              </div>

              <ul className="relative mt-6 space-y-3 flex-1">
                {plan.features.map((feature, j) => (
                  <motion.li
                    key={j}
                    initial={{opacity: 0, x: -10}}
                    whileInView={{opacity: 1, x: 0}}
                    viewport={{once: true}}
                    transition={{delay: 0.2 + j * 0.05}}
                    className="flex items-start gap-2 text-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-blue-600"/>
                    {feature}
                  </motion.li>
                ))}
              </ul>

              <Link
                href={plan.cta.href}
                className="relative mt-8"
                {...(external ? {target: "_blank", rel: "noopener noreferrer"} : {})}
              >
                <Button
                  size="lg"
                  variant={plan.highlight ? "default" : "outline"}
                  className="w-full rounded-full"
                >
                  {plan.cta.label}
                  <CtaIcon className="w-4 h-4"/>
                </Button>
              </Link>
            </motion.div>
          );
        })}
      </div>

      <p className="mt-8 text-center text-xs sm:text-sm text-muted-foreground">
        Prices in Pakistani Rupees. Your {TRIAL_DAYS}-day trial carries straight into the Business plan — nothing to
        set up again.
      </p>
    </section>
  );
};

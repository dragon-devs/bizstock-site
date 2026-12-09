"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {PlayCircle, ArrowRight, Download, XIcon} from "lucide-react";
import {DOWNLOAD_WINDOWS, TRIAL_DAYS} from "@/lib/site";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};
const clientLogos = [
  { id: 1, src: "/clients/shopify.png", alt: "Shopify" },
  { id: 2, src: "/clients/stripe.png", alt: "Stripe" },
  { id: 3, src: "/clients/amazon.png", alt: "Amazon" },
  { id: 4, src: "/clients/google.png", alt: "Google" },
  { id: 5, src: "/clients/slack.png", alt: "Slack" },
];

const BUSINESS_TYPES = ["Retail Shops", "Pharmacies", "Wholesalers", "Labs & Clinics", "Mobile Shops", "Distributors"];

const RotatingWord = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % BUSINESS_TYPES.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-flex justify-center overflow-hidden align-bottom h-[1.2em] min-w-[7ch]">
      <AnimatePresence mode="wait">
        <motion.span
          key={BUSINESS_TYPES[i]}
          initial={{y: "100%", opacity: 0}}
          animate={{y: "0%", opacity: 1}}
          exit={{y: "-100%", opacity: 0}}
          transition={{duration: 0.4}}
          className="whitespace-nowrap bg-gradient-to-r from-blue-600 via-emerald-500 to-blue-600 bg-clip-text text-transparent"
        >
          {BUSINESS_TYPES[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

export const HeroSection = () => {
  const [showVideo, setShowVideo] = useState(false);
  const [showClose, setShowClose] = useState(false);

  return (
    <section className="relative pt-24 sm:pt-32 pb-10 sm:pb-16 px-4">
      <div className="container mx-auto text-center max-w-6xl">
        {/* Hero Text */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={fadeInUp}>
            <Link
              href="/#whats-new"
              className="group inline-flex items-center gap-2 rounded-full border bg-background/70 backdrop-blur px-2 py-1 pr-3 text-xs sm:text-sm shadow-sm hover:border-primary/50 transition-colors max-w-full"
            >
              <span className="relative flex items-center rounded-full bg-primary text-primary-foreground px-2 py-0.5 text-[11px] font-semibold">
                <motion.span
                  className="absolute inset-0 rounded-full bg-primary"
                  animate={{scale: [1, 1.35], opacity: [0.6, 0]}}
                  transition={{duration: 1.6, repeat: Infinity}}
                />
                <span className="relative">NEW</span>
              </span>
              <span className="truncate">AI Assistant, bill reading & Google Drive backup</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform"/>
            </Link>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="mt-6 md:p-2 text-[2.1rem] leading-[1.15] sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground"
          >
            All-in-One POS & Inventory
            <br className="hidden sm:block"/>{" "}
            for <RotatingWord/>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="mt-5 sm:mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Sell faster at the counter, track stock with batches and expiry, read supplier bills
            straight into purchases, ask the AI Assistant how your business is doing, and keep a
            daily backup in your own Google Drive — on Windows and Android, online or offline.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-8 sm:mt-10"
          >
            <Link href={DOWNLOAD_WINDOWS} className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto rounded-full">
                <Download className="w-5 h-5"/>
                Start {TRIAL_DAYS}-Day Free Trial
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full"
                    onClick={() => setShowVideo(true)}
            >
              <PlayCircle className="w-5 h-5"/>
              Watch Introduction Video
            </Button>
          </motion.div>
          <motion.p variants={fadeInUp} className="mt-4 text-xs text-muted-foreground">
            Free for {TRIAL_DAYS} days · No card needed · Then <span className="font-mono">Rs 2,500</span>/month
          </motion.p>
        </motion.div>



        {/* Video Section */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
          className="relative mt-10 sm:mt-16 max-w-5xl mx-auto"

        >
          {/* Video Reveal */}
          <AnimatePresence>
            {showVideo && (
              <div className="md:px-14">
                <motion.div
                  key="video"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="aspect-video w-full rounded-xl overflow-hidden shadow-xl relative"
                >
                  <iframe
                    onMouseEnter={() => setShowClose(true)}
                    onMouseLeave={() => setShowClose(false)}
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/0y_8KbbN0j0?autoplay=1"
                    title="BizStock POS & Inventory Introduction"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>


                  {/* Close button */}
                  {showClose && (<button
                    onMouseEnter={() => setShowClose(true)}
                    onClick={() => setShowVideo(false)}
                    className="text-white absolute top-[13px] text-sm right-20 flex-col items-center justify-center hover:bg-transparent md:flex hidden hover:gap-1"
                  >
                    <XIcon /> <span className={"text-white/80 hover:text-white font-bold hover:bg-zinc-900 py-0.5 px-2 rounded-[3px] text-[14px]"}>Close</span>
                  </button>)}

                  {/* Phones have no hover — keep a close button always visible there */}
                  <button
                    onClick={() => setShowVideo(false)}
                    aria-label="Close video"
                    className="md:hidden absolute top-2 right-2 rounded-full bg-black/70 text-white p-1.5"
                  >
                    <XIcon className="w-4 h-4"/>
                  </button>
                </motion.div>
              </div>
            )}

          </AnimatePresence>

          {/*<motion.div*/}
          {/*  initial="hidden"*/}
          {/*  animate="visible"*/}
          {/*  variants={fadeInUp}*/}
          {/*  className="mt-16"*/}
          {/*>*/}
          {/*  <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">*/}
          {/*    Trusted by leading companies*/}
          {/*  </p>*/}

          {/*  <div className="relative overflow-hidden py-8">*/}
          {/*    <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />*/}
          {/*    <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />*/}

          {/*    <div className="relative">*/}
          {/*      /!* Infinite Sliding Logos *!/*/}
          {/*      <motion.div*/}
          {/*        className="flex gap-16"*/}
          {/*        animate={{ x: ["0%", "-100%"] }}*/}
          {/*        transition={{*/}
          {/*          duration: 25,*/}
          {/*          repeat: Infinity,*/}
          {/*          ease: "linear",*/}
          {/*        }}*/}
          {/*      >*/}
          {/*        {[...clientLogos, ...clientLogos].map((logo, index) => (*/}
          {/*          <div*/}
          {/*            key={index}*/}
          {/*            className="flex-shrink-0 w-28 sm:w-36 h-16 sm:h-20 flex items-center justify-center bg-muted/30 rounded-xl backdrop-blur-md shadow-sm border border-border transition hover:scale-105 hover:bg-muted/50 hover:grayscale-0 grayscale"*/}
          {/*          >*/}
          {/*            <Image*/}
          {/*              src={logo.src}*/}
          {/*              alt={logo.alt}*/}
          {/*              width={120}*/}
          {/*              height={60}*/}
          {/*              className="object-contain"*/}
          {/*            />*/}
          {/*          </div>*/}
          {/*        ))}*/}
          {/*      </motion.div>*/}
          {/*    </div>*/}
          {/*  </div>*/}

          {/*</motion.div>*/}

          {/* Background Dashboard Image */}
          <motion.div
            className="sm:rounded-2xl rounded-xl overflow-hidden mt-8"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <Image
              src="/bizstock-background.png"
              alt="BizStock POS & Inventory Dashboard"
              className="w-full object-cover"
              width={2000}
              height={1200}
              priority
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

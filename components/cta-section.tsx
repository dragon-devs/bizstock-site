import {motion} from "framer-motion";
import Link from "next/link";
import React from "react";
import {Monitor, Smartphone} from "lucide-react";
import {fadeInUp, staggerChildren} from "@/components/animate";
import {Button} from "@/components/ui/button";
import {APP_VERSION, DOWNLOAD_ANDROID, DOWNLOAD_WINDOWS, TRIAL_DAYS} from "@/lib/site";

export const CtaSection = () => {

  return (
    <motion.section
      id="download"
      className="py-16 sm:py-20 w-[100vw] left-[50%] right-[50%] ml-[-50vw] mr-[-50vw] text-foreground overflow-hidden relative scroll-mt-16"
      initial="initial"
      whileInView="animate"
      viewport={{once: true, margin: "-100px"}}
    >
      <motion.div
        className="absolute inset-0 opacity-30"
        initial={{backgroundPosition: "0% 50%"}}
        animate={{backgroundPosition: "100% 50%"}}
        transition={{duration: 20, repeat: Infinity, repeatType: "reverse"}}
        style={{
          backgroundImage: "url('data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"
        }}
      />
      <div className="container mx-auto px-4 text-center relative">
        <motion.h2
          className="text-3xl font-bold mb-5 tracking-tight sm:text-5xl"
          variants={fadeInUp}
        >
          Ready to Transform Your Business?
        </motion.h2>
        <motion.p
          className="text-base sm:text-xl mb-8 text-foreground/80 max-w-2xl mx-auto"
          variants={fadeInUp}
        >
          Download Bizstock v{APP_VERSION} and run your shop free for {TRIAL_DAYS} days — every feature unlocked.
        </motion.p>
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto"
          variants={staggerChildren}
        >
          <Link href={DOWNLOAD_WINDOWS} className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto rounded-full">
              <Monitor className="w-4 h-4"/> Download for Windows
            </Button>
          </Link>
          <Link href={DOWNLOAD_ANDROID} className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-full">
              <Smartphone className="w-4 h-4"/> Download for Android
            </Button>
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
};

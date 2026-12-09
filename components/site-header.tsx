'use client';

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { SiteTagsList } from "@/components/social-tags";
import { Button } from "@/components/ui/button";
import {
  LogInIcon,
  Star,
  MessageCircleQuestion,
  Sparkles, Rocket, Gift, Tag, Menu,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { APP_LOGIN } from "@/lib/site";

export const SiteHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  const siteTags = [
    { name: "What's New", href: '/#whats-new', icon: <Gift className="w-4 h-4" /> },
    { name: 'Features', href: '/#features', icon: <Sparkles className="w-4 h-4" /> },
    { name: 'Pricing', href: '/#pricing', icon: <Tag className="w-4 h-4" /> },
    { name: 'Testimonials', href: '/#testimonials', icon: <Star className="w-4 h-4" /> },
    { name: 'FAQ', href: '/#faq', icon: <MessageCircleQuestion className="w-4 h-4" /> },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      id="header"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'backdrop-blur-md bg-background/65' : 'bg-transparent'
      }`}
    >
      <div className="container max-w-[72rem] mx-auto sm:p-4 p-2">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/biz-stock-logo.svg"
              className="w-8 h-8 -mr-1 dark:invert"
              alt="Biz Stock"
              width={100}
              height={100}
            />
            <span className="text-base tracking-tighter font-bold text-foreground bg-clip-text hover:text-primary">
              bizstock
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden lg:flex text-sm items-center space-x-6 xl:space-x-8 text-foreground">
            {siteTags.map((tag) => (
              <Link
                key={tag.name}
                href={tag.href}
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                {tag.icon}
                {tag.name}
              </Link>
            ))}
          </nav>
          {/* Action Buttons */}
          <div className="flex items-center gap-1.5 md:gap-3">
            <ThemeToggle />
            {/* Login Button */}
            <Link href={APP_LOGIN} className="hidden sm:block">
              <Button variant="outline" className="flex items-center gap-2 bg-background shadow-none">
                <LogInIcon className="w-4 h-4" />
                <span>Login</span>
              </Button>
            </Link>

            {/* Get Started Button */}
            <Link href="/#download">
              <Button className="flex items-center gap-2 rounded-full sm:rounded-md">
                <Rocket className="w-4 h-4" />
                <span>Get Started</span>
              </Button>
            </Link>

            {/* Mobile menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 max-w-[85vw] rounded-l-3xl">
                <SheetTitle className="text-left">Menu</SheetTitle>
                <nav className="mt-6 flex flex-col gap-1">
                  {siteTags.map((tag) => (
                    <SheetClose asChild key={tag.name}>
                      <Link
                        href={tag.href}
                        className="flex items-center gap-3 rounded-xl px-3 py-3 text-base hover:bg-muted transition-colors"
                      >
                        {tag.icon}
                        {tag.name}
                      </Link>
                    </SheetClose>
                  ))}
                  <SheetClose asChild>
                    <Link
                      href={APP_LOGIN}
                      className="mt-4 flex items-center gap-3 rounded-xl border px-3 py-3 text-base hover:bg-muted transition-colors"
                    >
                      <LogInIcon className="w-4 h-4" />
                      Login
                    </Link>
                  </SheetClose>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

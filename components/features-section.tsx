import {
  Building2,
  CloudCog,
  Database,
  LineChart,
  Settings2,
  Shield,
} from "lucide-react";
import { motion } from "framer-motion";
import React from "react";

export const FeaturesSection = () => {
  const features = [
    {
      icon: <Database className="w-8 h-8 text-blue-500" />,
      title: "Live Inventory Management",
      description:
        "Track every product in real-time with instant updates, auto stock alerts, and variant-level control never run out or overstock again.",
    },
    {
      icon: <LineChart className="w-8 h-8 text-rose-500" />,
      title: "AI Assistant & Analytics",
      description:
        "Ask \"how were sales today?\" in English or Urdu and get the answer with charts from your own records, plus dashboards and daily reports for every decision.",
    },
    {
      icon: <CloudCog className="w-8 h-8 text-green-500" />,
      title: "Cloud Sync & Google Drive Backup",
      description:
        "Sync every device in real time, and keep a daily backup in your own Google Drive, locked with your licence key, so your data survives even a lost or broken device.",
    },
    {
      icon: <Building2 className="w-8 h-8 text-purple-500" />,
      title: "Multi-Branch Management",
      description:
        "Group your shops under one head office, open any branch from one computer, and keep each shop's stock, staff and prices apart.",
    },
    {
      icon: <Shield className="w-8 h-8 text-indigo-500" />,
      title: "Enterprise-Grade Security",
      description:
        "Encrypted local data, editable roles and permissions, a recycle bin for deleted records and daily encrypted backups give you full control and peace of mind.",
    },
    {
      icon: <Settings2 className="w-8 h-8 text-amber-500" />,
      title: "Flexible & Customizable",
      description:
        "Easily tailor workflows, invoice formats, barcode settings, and user roles to match your exact business operations.",
    },
  ];
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };
  
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };
  
  return (
    <motion.section
      id="features"
      className="py-16 sm:py-20 w-[100vw] relative left-[50%] right-[50%] ml-[-50vw] mr-[-50vw] bg-background/80"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
    >
      <div className="container max-w-[72rem] mx-auto px-4">
        <motion.div className="text-center mb-10 sm:mb-16" variants={itemVariants}>
          <h2
            id="features-heading"
            className="text-3xl font-bold tracking-tight sm:text-5xl"
          >
            Built for Business. Packed with Power.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-foreground/80 max-w-2xl mx-auto">
            Whether you run a retail shop, wholesale business, or multi-branch
            operation BizStock gives you everything to manage stock, sales,
            reports, and more in one intuitive platform.
          </p>
        </motion.div>
        
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 sm:gap-6 gap-4"
          variants={containerVariants}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileInView={{ scale: 1 }}
              className="p-5 sm:p-6 bg-background rounded-xl hover:shadow-xl hover:shadow-blue-500/50 transition-all duration-300 transform origin-center"
            >
              <motion.div
                className="mb-4"
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.5 }}
              >
                {feature.icon}
              </motion.div>
              <motion.h3
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-xl font-semibold mb-2 tracking-tight"
              >
                {feature.title}
              </motion.h3>
              <motion.p
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="text-foreground/70 leading-relaxed text-sm"
              >
                {feature.description}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

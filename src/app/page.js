"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, Play, Sparkles, BrainCircuit,
  Lightbulb, Star, TrendingUp, Rocket
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DiscoverStory } from "@/components/home/DiscoverStory";
import { MemoryLane } from "@/components/home/MemoryLane";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-inter">
      <Navbar />

      {/* Hero Section - Refined for Premium Visualization */}
      <main className="flex-1 relative min-h-[90vh] flex flex-col items-center justify-center p-4 overflow-hidden bg-white">

        {/* Animated Background Gradients */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] -z-10 translate-y-1/2 -translate-x-1/2" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-50/50 rounded-full blur-[150px] -z-20" />

        <div className="container mx-auto max-w-6xl text-center space-y-12 relative z-10 pt-10">

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-[10px] md:text-xs font-black text-primary uppercase tracking-[0.2em]"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Empowering the Next Generation of Visionaries
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-5xl md:text-8xl font-black tracking-tight text-slate-900 leading-[1.1]"
            >
              Building <span className="text-primary italic">Leaders</span> <br className="hidden md:block" />
              Empowering <span className="text-secondary italic">Innovators</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base md:text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium px-4"
            >
              Daffodil Entrepreneurs Club (DEC) is more than a club—it's a high-impact ecosystem where raw mindset meets world-class mentorship and investment.
            </motion.p>
          </div>

          {/* New Call to Action & Video Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4"
          >
            <a
              href="https://forms.gle/CpuFHbPMCwXcUPAY8"
              target="_blank"
              rel="noopener noreferrer"
              className="group h-14 px-10 rounded-2xl bg-slate-900 text-white font-bold flex items-center gap-3 hover:bg-black transition-all shadow-2xl hover:shadow-primary/20 transform hover:-translate-y-1 uppercase text-sm tracking-widest"
            >
              Join the Ecosystem
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <Link
              href="/about/at-a-glance"
              className="h-14 px-10 rounded-2xl border-2 border-slate-100 bg-white/50 backdrop-blur-md text-slate-700 font-bold flex items-center gap-3 hover:bg-slate-50 transition-all uppercase text-sm tracking-widest hover:border-primary/20"
            >
              <Play className="w-4 h-4 text-primary fill-primary" />
              Watch Story
            </Link>
          </motion.div>

          {/* Hero Visual Preview - Floating Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="relative mt-16 max-w-5xl mx-auto px-4"
          >
            <div className="absolute -inset-4 bg-primary/5 blur-3xl rounded-[3rem] -z-10" />
            <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden border-8 border-white shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] aspect-[16/8] md:aspect-[16/7]">
              <Image
                src="/assets/as.jpg"
                alt="Entrepreneurship Culture"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 text-left">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <span className="text-white text-[10px] md:text-xs font-black uppercase tracking-[0.2em]">Mindset Sessions</span>
                </div>
                <h3 className="text-white text-xl md:text-3xl font-black">Culture of Innovation</h3>
              </div>
            </div>
          </motion.div>

          {/* Quick Stats Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pt-16 mt-16 border-t border-slate-100"
          >
            {[
              { label: "Active Members", value: "800+" },
              { label: "Startups Launched", value: "50+" },
              { label: "Live Events", value: "120+" },
              { label: "Industry Partners", value: "25+" },
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <div className="text-2xl md:text-4xl font-black text-slate-900 mb-1 group-hover:text-primary transition-colors">{stat.value}</div>
                <div className="text-[10px] md:text-xs text-slate-400 font-bold uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </main>

      {/* Other Sections */}
      <DiscoverStory />
      <MemoryLane />

      {/* Our Core Values Section - Visual Representation */}
      <section className="py-24 bg-white border-t border-slate-50">
        <div className="container mx-auto px-4 text-center space-y-16">
          <div className="space-y-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-widest leading-tight"
            >
              Our Core <span className="text-primary italic">Values</span>
            </motion.h2>
            <div className="h-1.5 w-24 bg-primary mx-auto rounded-full" />
          </div>

          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 max-w-6xl mx-auto">
            {[
              { name: "Mindset", icon: <BrainCircuit className="w-5 h-5 md:w-6 md:h-6" /> },
              { name: "Innovation", icon: <Lightbulb className="w-5 h-5 md:w-6 md:h-6" /> },
              { name: "Legacy", icon: <Star className="w-5 h-5 md:w-6 md:h-6" />, highlight: true },
              { name: "Investment", icon: <TrendingUp className="w-5 h-5 md:w-6 md:h-6" /> },
              { name: "Growth", icon: <Rocket className="w-5 h-5 md:w-6 md:h-6" /> }
            ].map((val, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8, scale: 1.05 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`
                  px-8 md:px-14 py-4 md:py-6 rounded-[2rem] border transition-all duration-500 cursor-default flex items-center gap-4 md:gap-6
                  ${val.highlight
                    ? "bg-amber-50/50 border-amber-200 text-amber-600 shadow-xl shadow-amber-500/10 ring-8 ring-amber-50/30"
                    : "bg-white border-slate-100 text-slate-700 shadow-lg hover:border-primary/30 hover:text-primary hover:shadow-primary/10"
                  }
                `}
              >
                <span className={val.highlight ? "text-amber-500 scale-125" : "text-slate-400"}>
                  {val.icon}
                </span>
                <span className="font-black text-base md:text-2xl tracking-tight leading-none">{val.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LucideIcon, ArrowRight, CheckCircle2, Star, Globe, Zap, Shield, Layout, Search, Layers, TrendingUp, Tag, Key, Settings, Code, ShoppingCart, Building2, UserCircle, Target, Newspaper, ChevronDown, ShoppingBag, HeartPulse, Home, Gavel, Contact, Calculator, GraduationCap, Store, Wallet, Laptop, Clock, Handshake, Lightbulb, ClipboardList, Monitor, Code2, Rocket, ListChecks, Smartphone, Timer, ShieldCheck, Server, BarChart3, FileText, ChevronRight, Plus, Minus, ChevronLeft, Quote, Truck, Users, Sparkles, Plane, Car, Hospital, Pill, Stethoscope, Gem, Bug, Droplets, Send } from "lucide-react";

const TickerItem = ({ text, icon: Icon }: { text: string; icon: LucideIcon; key?: any }) => (
  <div className="flex items-center gap-2 px-8 whitespace-nowrap">
    <Icon className="w-4 h-4 text-brand" />
    <span className="text-sm font-medium tracking-wide uppercase text-zinc-400">{text}</span>
  </div>
);

const AccordionItem = ({ title, content, defaultOpen = false }: { title: string; content: string; defaultOpen?: boolean }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="mb-4">
      <motion.button 
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full text-left px-8 py-5 rounded-full flex items-center justify-between transition-all duration-300 ${
          isOpen ? 'bg-brand text-zinc-950 shadow-[0_0_30px_rgba(0,209,255,0.3)]' : 'bg-zinc-900 text-zinc-100 border border-zinc-800 hover:border-brand/50'
        }`}
      >
        <span className="text-lg font-bold flex items-center gap-3">
          <span className="w-6 flex justify-center">{isOpen ? '—' : '+'}</span>
          {title}
        </span>
      </motion.button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-14 py-6 text-zinc-400 leading-relaxed text-lg">
              {content}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FloatingWindow = ({ 
  className, 
  title, 
  icon: Icon, 
  delay = 0 
}: { 
  className: string; 
  title: string; 
  icon: LucideIcon; 
  delay?: number 
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ delay, duration: 0.8, ease: "easeOut" }}
    className={`absolute bg-zinc-900/80 backdrop-blur-md border border-brand/20 rounded-xl shadow-[0_0_20px_rgba(0,209,255,0.15)] p-4 flex items-center gap-3 z-20 ${className}`}
  >
    <div className="w-10 h-10 rounded-lg bg-brand flex items-center justify-center text-zinc-950">
      <Icon className="w-5 h-5" />
    </div>
    <div>
      <p className="text-[10px] font-semibold text-brand/60 uppercase tracking-wider leading-none mb-1">Active Now</p>
      <p className="text-sm font-bold text-white leading-none">{title}</p>
    </div>
  </motion.div>
);

export default function App() {
  const [showCtaTooltip, setShowCtaTooltip] = useState(false);
  const tickerItems = [
    { text: "1000+ Projects Completed", icon: Zap },
    { text: "Worldwide Clients", icon: Globe },
    { text: "Top Rated Agency", icon: Star },
    { text: "99% Client Satisfaction", icon: Shield },
    { text: "SEO Optimized", icon: Search },
    { text: "Custom Development", icon: Layout },
  ];

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-zinc-100 selection:bg-brand/30 overflow-x-hidden webtrix-root">

      <main className="relative pt-20 pb-20 bg-grid-dark">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <img
                      key={i}
                      src={`https://picsum.photos/seed/user${i}/100/100`}
                      alt="User"
                      className="w-8 h-8 rounded-full border-2 border-white"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1 ml-2">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-bold">4.9/5</span>
                  <span className="text-sm text-zinc-500 font-medium">from 200+ reviews</span>
                </div>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] tracking-tight mb-6">
                We Build <span className="text-brand">Digital Experiences</span> That Convert.
              </h1>
              
              <p className="text-lg md:text-xl text-zinc-400 leading-relaxed mb-10 max-w-xl">
                Webtrix Innovations is a premier web development agency specializing in high-performance websites that dominate search results and turn visitors into loyal customers.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <motion.button 
                  whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(59, 130, 246, 0.6)" }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-brand text-white px-8 py-4 rounded-full text-lg font-bold transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-500/30 group btn-shine"
                >
                  Request Proposal
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.02, borderColor: "#3b82f6", backgroundColor: "#0f172a" }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-slate-800/50 border-2 border-slate-800 text-white px-8 py-4 rounded-full text-lg font-bold transition-all flex items-center justify-center gap-2"
                >
                  View Packages
                </motion.button>
              </div>

              <div className="flex flex-wrap items-center gap-x-8 gap-y-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                <div className="flex items-center gap-2 font-display font-bold text-xl">
                  <Globe className="w-6 h-6" /> Google
                </div>
                <div className="flex items-center gap-2 font-display font-bold text-xl">
                  <Zap className="w-6 h-6" /> Upwork
                </div>
                <div className="flex items-center gap-2 font-display font-bold text-xl">
                  <CheckCircle2 className="w-6 h-6" /> Clutch
                </div>
              </div>
            </motion.div>

            {/* Right Content - Mockup */}
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative z-10"
              >
                {/* Main Laptop Mockup */}
                <div className="relative rounded-2xl overflow-hidden border-[12px] border-zinc-900 shadow-2xl bg-zinc-900 aspect-[16/10]">
                  <img
                    src="https://picsum.photos/seed/dashboard/1200/800"
                    alt="Web Dashboard"
                    className="w-full h-full object-cover opacity-90"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900/40 to-transparent pointer-events-none" />
                </div>

                {/* Floating Elements */}
                <FloatingWindow 
                  className="-top-8 -left-8" 
                  title="SEO Optimization" 
                  icon={Search} 
                  delay={0.4}
                />
                <FloatingWindow 
                  className="top-1/2 -right-12 -translate-y-1/2" 
                  title="Lead Generation" 
                  icon={Zap} 
                  delay={0.6}
                />
                <FloatingWindow 
                  className="-bottom-8 left-12" 
                  title="Custom UI/UX" 
                  icon={Layout} 
                  delay={0.8}
                />

                {/* Background Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand/10 blur-[120px] -z-10 rounded-full" />
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      {/* Ticker Bar */}
      <div className="bg-zinc-900 py-8 relative overflow-hidden flex items-center">
        <div className="flex animate-infinite-scroll">
          {[...tickerItems, ...tickerItems].map((item, index) => (
            <TickerItem key={index} text={item.text} icon={item.icon} />
          ))}
        </div>
      </div>

      {/* Deliverables Section */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Our Deliverables</h2>
            <p className="text-zinc-400 text-lg">High-quality assets delivered with every project.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Custom UI/UX Design", icon: Layout, desc: "Modern, intuitive interfaces tailored to your brand." },
              { title: "SEO Strategy", icon: Search, desc: "Comprehensive keyword research and on-page optimization." },
              { title: "Performance Report", icon: Zap, desc: "Detailed analysis of speed, accessibility, and SEO." }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(59, 130, 246, 0.4)" }}
                className="p-8 rounded-[2.5rem] bg-[#0f172a]/50 backdrop-blur-md border border-slate-800 transition-all duration-300 cursor-default group"
              >
                <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center mb-6 group-hover:bg-brand group-hover:shadow-[0_0_25px_#2563eb] transition-all duration-300">
                  <item.icon className="w-8 h-8 text-brand group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300" />
                </div>
                <h3 className="text-2xl font-black text-white mb-3">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* End-to-End Solutions Section */}
      <section className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
          <svg width="100%" height="100%">
            <line x1="0" y1="20%" x2="100%" y2="40%" stroke="white" strokeDasharray="5,5" />
            <line x1="0" y1="60%" x2="100%" y2="80%" stroke="white" strokeDasharray="5,5" />
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">End-to-End Solutions</h2>
              <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                From initial concept to final deployment and ongoing maintenance, we provide a complete suite of services to ensure your digital success.
              </p>
              <ul className="space-y-4">
                {["Strategy & Discovery", "Design & Prototyping", "Full-Stack Development", "Testing & QA", "Launch & Growth"].map((step, i) => (
                  <li key={i} className="flex items-center gap-3 text-zinc-100 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-brand" />
                    {step}
                  </li>
                ))}
              </ul>
            </div>
            <motion.div 
              whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(59, 130, 246, 0.4)" }}
              className="bg-[#0f172a]/50 backdrop-blur-md p-8 rounded-[2.5rem] border border-slate-800 transition-all duration-300"
            >
              <img 
                src="https://picsum.photos/seed/solutions/800/600" 
                alt="Solutions" 
                className="rounded-2xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          {/* Top Center-Aligned Text */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-bold mb-8"
            >
              Powerful Website Development Services
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-4 text-zinc-400 text-lg leading-relaxed"
            >
              <p>
                Our approach begins with AI-driven discovery, ensuring every pixel and interaction is backed by data and user behavior analysis. We don't just build websites; we engineer digital growth engines.
              </p>
              <p>
                By prioritizing clean code and modern architecture, we deliver lightning-fast performance and seamless scalability. Your success is built on a foundation of technical excellence and creative innovation.
              </p>
            </motion.div>
          </div>

          {/* Bottom Split Section */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-zinc-900 text-brand text-xs font-bold uppercase tracking-widest mb-6 border border-brand/20">
                Trusted Website Development Agency
              </span>
              <h3 className="text-4xl md:text-5xl font-display font-bold leading-tight mb-6">
                Professional, Scalable, and SEO-Friendly Web Development Services
              </h3>
              <h4 className="text-xl font-bold text-brand mb-6 uppercase tracking-wide">
                Every Type Of Website You Need. DELIVERED
              </h4>
              <p className="text-zinc-400 text-lg leading-relaxed mb-10">
                We have successfully delivered high-impact projects across diverse industries, including complex e-commerce platforms, robust corporate portals, and high-converting landing pages. Our team ensures your digital presence is not just beautiful, but a powerful business asset.
              </p>
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(59, 130, 246, 0.6)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-brand text-white px-8 py-4 rounded-full text-lg font-bold transition-all flex items-center justify-center gap-2 group shadow-xl shadow-blue-500/30 btn-shine"
              >
                Let’s Create My Website
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
              </motion.button>
            </motion.div>

            {/* Right Column - Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-[#0f172a]/50 backdrop-blur-md rounded-[2.5rem] p-8 border border-slate-800 shadow-inner">
                <img 
                  src="https://picsum.photos/seed/developer-illustration/800/600" 
                  alt="Web Developer Illustration" 
                  className="w-full h-auto rounded-2xl shadow-lg"
                  referrerPolicy="no-referrer"
                />
                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand/10 rounded-full blur-2xl -z-10" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-slate-900/5 rounded-full blur-2xl -z-10" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-brand font-bold uppercase tracking-widest text-sm mb-4"
            >
              Why Hire Webtrix Innovations
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-display font-bold text-zinc-100"
            >
              Benefits of Choosing Webtrix for Web Development.
            </motion.h2>
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {[
              {
                title: "One-Stop Solution for all Web Needs.",
                desc: "From design and development to SEO and maintenance, we handle everything under one roof for a seamless experience.",
                icon: Layers
              },
              {
                title: "Scalable and Future-Ready Solutions.",
                desc: "We build with the future in mind, ensuring your website grows alongside your business without technical debt.",
                icon: TrendingUp
              },
              {
                title: "Feature-Loaded Sites at Competitive Prices.",
                desc: "Get premium features and high-end performance without the enterprise price tag. We maximize your ROI.",
                icon: Tag
              },
              {
                title: "Complete Ownership & Control.",
                desc: "You own 100% of your code and assets. No vendor lock-in, just pure freedom and total control over your digital property.",
                icon: Key
              }
            ].map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-[#0f172a]/50 backdrop-blur-md p-8 rounded-[2.5rem] border border-slate-800 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/5 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center mb-6 group-hover:bg-brand group-hover:shadow-[0_0_25px_#2563eb] transition-all duration-300">
                  <benefit.icon className="w-6 h-6 text-zinc-400 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-black mb-4 text-white">{benefit.title}</h3>
                <p className="text-slate-400 leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(59, 130, 246, 0.6)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-brand text-white px-10 py-4 rounded-full text-lg font-bold transition-all flex items-center gap-2 group shadow-xl shadow-blue-500/30 btn-shine"
            >
              Get a FREE Website Quote!
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Pricing Plans Section */}
      <section id="pricing" className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-bold mb-4"
            >
              Global-Quality at Indian Prices
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl font-bold text-brand mb-6"
            >
              Affordable Doesn’t Mean Ordinary or Cheap.
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-zinc-400 text-lg leading-relaxed"
            >
              With over 10+ years of expertise, we offer transparent pricing that delivers world-class digital solutions tailored to your budget. No hidden costs, just exceptional value.
            </motion.p>
          </div>

          {/* Pricing Grid */}
          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            {[
              {
                name: "Startup",
                bestFor: "Best for New Ventures",
                usd: "199",
                inr: "15,000",
                tabColor: "bg-zinc-900",
                features: ["5 Pages Website", "Free Logo Design", "Mobile Responsive", "WhatsApp Integration", "1 Year Support"],
                featured: false
              },
              {
                name: "Small Business",
                bestFor: "Best for Growing Companies",
                usd: "499",
                inr: "40,000",
                tabColor: "bg-brand",
                features: ["10 Pages Website", "Free Logo Design", "SEO Optimized", "WhatsApp Integration", "2 Years Support", "Custom UI/UX"],
                featured: true
              },
              {
                name: "E-commerce",
                bestFor: "Best for Online Stores",
                usd: "999",
                inr: "80,000",
                tabColor: "bg-zinc-900",
                features: ["Unlimited Products", "Payment Gateway", "Inventory Management", "WhatsApp Integration", "Lifetime Support", "Mobile App Ready"],
                featured: false
              }
            ].map((plan, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={plan.featured 
                  ? { scale: 1.07, boxShadow: "0 0 50px rgba(255, 255, 255, 0.4)" } 
                  : { scale: 1.02, boxShadow: "0 0 40px rgba(59, 130, 246, 0.4)" }
                }
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                 className={`relative flex flex-col bg-[#0f172a]/50 backdrop-blur-md rounded-[2.5rem] border ${plan.featured ? 'border-brand shadow-[0_0_40px_rgba(37,99,235,0.2)] scale-105 z-10' : 'border-slate-800'} overflow-hidden transition-all duration-500`}
              >
                {/* Tab Header */}
                <div className={`h-3 w-full ${plan.tabColor}`} />
                
                <div className="p-8 flex-grow flex flex-col">
                  <div className="mb-8">
                    <h4 className="text-3xl font-black text-white mb-1">{plan.name}</h4>
                    <p className="text-sm font-medium text-slate-500">{plan.bestFor}</p>
                  </div>

                  <div className="mb-8">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black text-white">${plan.usd}</span>
                      <span className="text-slate-500 font-medium">USD</span>
                    </div>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-2xl font-bold text-slate-400">₹{plan.inr}</span>
                      <span className="text-slate-500 font-medium text-sm">INR</span>
                    </div>
                  </div>

                  <ul className="space-y-4 mb-10 flex-grow">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-slate-400">
                        <CheckCircle2 className={`w-5 h-5 mt-0.5 shrink-0 ${plan.featured ? 'text-brand' : 'text-slate-400'}`} />
                        <span className="text-sm font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.button 
                    whileHover={plan.featured 
                      ? { scale: 1.05, boxShadow: "0 0 30px white", backgroundColor: "#f8fafc" } 
                      : { scale: 1.05, boxShadow: "0 0 25px rgba(59, 130, 246, 0.6)" }
                    }
                    whileTap={{ scale: 0.95 }}
                    className={`w-full py-4 rounded-full font-bold transition-all flex items-center justify-center gap-2 group btn-shine ${plan.featured ? 'bg-white text-brand' : 'bg-brand text-white shadow-lg shadow-blue-500/30'}`}
                  >
                    Get Started Now
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Service Inclusions Section */}
      <section className="py-24 bg-zinc-900/20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center max-w-4xl mx-auto mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-bold mb-4 leading-tight"
            >
              Build High-Performing Websites with India’s Trusted Web Development Company
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl font-bold text-brand mb-6 uppercase tracking-wider"
            >
              We Make Every Promise Count
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-zinc-400 text-lg leading-relaxed"
            >
              Our in-house team of UI/UX designers, developers, and SEO experts work together to deliver a comprehensive digital solution that drives real business results.
            </motion.p>
          </div>

          {/* Inclusions Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Key Inclusions",
                image: "https://picsum.photos/seed/inclusion1/800/400",
                items: ["Custom-made/template sites", "Responsive design", "Fast-speed", "SSL Certificate", "SEO-optimized", "Browser-compatibility"]
              },
              {
                title: "Design & Branding",
                image: "https://picsum.photos/seed/design2/800/400",
                items: ["Custom graphics", "Licensed stock photos", "Unique Logo Design", "UI/UX Optimization"]
              },
              {
                title: "Key Integrations",
                image: "https://picsum.photos/seed/integration3/800/400",
                items: ["Social Media (FB, IG, LI)", "Google Analytics", "Search Console", "Live Chat", "CRM/ERP Integration"]
              },
              {
                title: "Hosting & Domain",
                image: "https://picsum.photos/seed/hosting4/800/400",
                items: ["Top-Tier Hosting (CloudFlare, AWS)", "Domain Set-Up", "Server Configuration", "Database Optimization"]
              },
              {
                title: "Quality Assurance",
                image: "https://picsum.photos/seed/qa5/800/400",
                items: ["Thorough Testing", "Speed Checks", "Mobile-First Testing", "Threat Detection"]
              },
              {
                title: "Post Launch",
                image: "https://picsum.photos/seed/launch6/800/400",
                items: ["Free Training", "Expiration Reminders", "Maintenance Support", "Email Integration"]
              },
              {
                title: "Other Valuable Bonuses",
                image: "https://picsum.photos/seed/bonus7/800/400",
                items: ["Free Hosting & Domain (pkg based)", "Transparent Pricing", "Expert Ideas", "SEO-Friendly Content"]
              }
            ].map((inclusion, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`bg-[#0f172a]/50 backdrop-blur-md rounded-[2.5rem] border border-slate-800 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 ${idx === 6 ? 'md:col-span-2' : ''}`}
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={inclusion.image} 
                    alt={inclusion.title} 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700 opacity-60 hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <h4 className="text-3xl font-black text-white mb-6">{inclusion.title}</h4>
                  <ul className="grid sm:grid-cols-2 gap-4">
                    {inclusion.items.map((item, iIdx) => (
                      <li key={iIdx} className="flex items-start gap-3 text-slate-400">
                        <CheckCircle2 className="w-5 h-5 text-brand mt-0.5 shrink-0" />
                        <span className="text-sm font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>














    </div>
  );
}

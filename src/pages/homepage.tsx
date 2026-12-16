import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useState } from "react";
import { ArrowRight, Send, Sparkles, Target, TrendingUp, BarChart2, Users, Award, Zap, Globe, Lock, RefreshCw, ChevronRight, CheckCircle2, Eye, Crown, Activity, Gauge, Link2, Hash, Layers, TrendingDown, ArrowUpRight, ArrowDownRight, Star, Film, Play, Calendar, Clock, PieChart, Code2, Download, Github, Linkedin, Mail, Shield, MessageSquare, Heart, BookOpen, ExternalLink, Brain, Cpu, Database, Terminal, LineChart, ShieldCheck, Layers2, Cog, Zap as ZapIcon, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Homepage: React.FC = () => {
  const [formSuccess, setFormSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSuccess(true);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 selection:bg-blue-500/30">
      <Header activePath="/" />
      <main>
        {/* =============================================
             SECTION 1: WHO I AM
             ============================================= */}
        <section id="about" className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background Atmosphere */}
          <motion.div
            initial={false}
            animate={{ 
              scale: [1, 1.02, 1],
              rotate: [0, 1, 0, -1, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 -z-10"
          >
            <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl" />
          </motion.div>

          {/* Floating Particles */}
          <div className="absolute inset-0 overflow-hidden -z-10">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: [0, 0.3, 0],
                  scale: [0, 1, 0],
                  x: [0, (Math.random() - 0.5) * 200],
                  y: [0, (Math.random() - 0.5) * 200]
                }}
                transition={{ 
                  duration: 8 + Math.random() * 4, 
                  repeat: Infinity, 
                  delay: Math.random() * 5,
                  ease: "easeInOut"
                }}
                className="absolute w-1 h-1 bg-blue-400/50 rounded-full"
                style={{ 
                  left: `${Math.random() * 100}%`, 
                  top: `${Math.random() * 100}%` 
                }}
              />
            ))}
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 relative z-10">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center"
            >
              {/* Left: Visual Identity */}
              <motion.div
                variants={itemVariants}
                className="relative"
              >
                <div className="relative">
                  {/* Main Avatar/Visual Card */}
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                    className="relative w-full max-w-md mx-auto aspect-square"
                  >
                    {/* Glow Rings */}
                    <motion.div
                      animate={{ 
                        scale: [1, 1.15, 1],
                        opacity: [0.4, 0.1, 0.4]
                      }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-xl"
                    />
                    <motion.div
                      animate={{ 
                        scale: [1, 1.1, 1],
                        opacity: [0.3, 0.05, 0.3]
                      }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                      className="absolute inset-4 bg-gradient-to-r from-cyan-500/10 to-pink-500/10 rounded-2xl blur-xl"
                    />
                    
                    {/* Core Identity Card */}
                    <div className="relative bg-slate-900/50 border border-slate-800 rounded-3xl p-8 md:p-12 backdrop-blur-xl">
                      <div className="text-center">
                        <motion.div
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                          className="inline-flex items-center justify-center w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-2xl"
                        >
                          <Brain className="w-12 h-12 text-blue-400" />
                        </motion.div>
                        
                        <motion.h1
                          variants={itemVariants}
                          className="text-4xl md:text-5xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-300 to-purple-400"
                        >
                          Ayush Vishwakarma
                        </motion.h1>
                        
                        <motion.p
                          variants={itemVariants}
                          className="text-lg text-slate-400 mb-6"
                        >
                          Business &amp; Data Analytics Specialist
                        </motion.p>
                        
                        <motion.div
                          variants={itemVariants}
                          className="flex flex-wrap items-center justify-center gap-3 mb-8"
                        >
                          <span className="px-4 py-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 rounded-full text-sm font-medium">
                            3+ Years Experience
                          </span>
                          <span className="px-4 py-2 bg-purple-500/10 border border-purple-500/30 text-purple-400 rounded-full text-sm font-medium">
                            4+ Years Technical Engagement
                          </span>
                          <span className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full text-sm font-medium">
                            Gurugram, India
                          </span>
                        </motion.div>

                        {/* Key Metrics */}
                        <motion.div
                          variants={itemVariants}
                          className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-800"
                        >
                          {[
                            { value: "₹3L/mo", label: "Cost Savings" },
                            { value: "90%", label: "Manual Effort Reduced" },
                            { value: "25+", label: "Workflows Automated" }
                          ].map((metric, i) => (
                            <motion.div
                              key={metric.label}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.7 + i * 0.1 }}
                              className="text-center"
                            >
                              <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                                {metric.value}
                              </div>
                              <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">
                                {metric.label}
                              </div>
                            </motion.div>
                          ))}
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Floating Tech Badges */}
                  <motion.div
                    animate={{
                      y: [0, -20, 0],
                      x: [0, 10, 0]
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-4 -right-4"
                  >
                    <div className="bg-slate-900/60 border border-blue-500/30 rounded-xl p-3 backdrop-blur-xl">
                      <div className="flex items-center gap-2 text-blue-400 text-xs font-mono">
                        <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                        Python • SQL • n8n
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    animate={{
                      y: [0, 15, 0],
                      x: [0, -10, 0]
                    }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute -bottom-4 -left-4"
                  >
                    <div className="bg-slate-900/60 border border-purple-500/30 rounded-xl p-3 backdrop-blur-xl">
                      <div className="flex items-center gap-2 text-purple-400 text-xs font-mono">
                        <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                        FastAPI • PostgreSQL • Render
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Right: Story & Philosophy */}
              <motion.div
                variants={itemVariants}
                className="space-y-8"
              >
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-1 h-10 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full" />
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
                    WHO I AM
                  </span>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl md:text-6xl font-bold leading-tight text-white"
                >
                  Building systems that
                  <br />
                  <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
                    run themselves
                  </span>
                  <br />
                  so businesses run better.
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-xl"
                >
                  I bridge the gap between business operations and technical execution. 
                  With a background in finance, logistics, and analytics — backed by 4+ years 
                  of hands-on technical engagement — I design and deploy autonomous systems 
                  that eliminate manual work, unlock data visibility, and give you back control.
                </motion.p>

                {/* Philosophy Cards */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  {[
                    { icon: Brain, color: "blue", title: "Systems Thinking", desc: "Not just code — end-to-end operational architecture" },
                    { icon: Cpu, color: "purple", title: "Automation First", desc: "If it repeats, it gets automated. Period." },
                    { icon: Database, color: "emerald", title: "Data-Driven", desc: "Every decision backed by measurable insights" },
                    { icon: Terminal, color: "amber", title: "Owner's Mindset", desc: "You own the stack, the data, and the outcomes" }
                  ].map((item, i) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + i * 0.1 }}
                      className="group p-5 bg-slate-900/40 border border-slate-800 rounded-2xl hover:border-blue-500/30 transition-all"
                    >
                      <div className={`w-10 h-10 rounded-xl bg-${item.color}-500/20 border border-${item.color}-500/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <item.icon className={`w-5 h-5 text-${item.color}-400`} />
                      </div>
                      <h4 className="font-bold text-white mb-1">{item.title}</h4>
                      <p className="text-sm text-slate-400">{item.desc}</p>
                    </motion.div>
                  ))}
                </motion.div>

                {/* CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="flex flex-wrap gap-4 pt-4"
                >
                  <a
                    href="#contact"
                    className="group px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-[0_0_30px_rgba(37,99,235,0.4)] flex items-center gap-3"
                  >
                    <span>Start a Systems Review</span>
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.div>
                  </a>
                  <a
                    href="#what-i-do"
                    className="px-8 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-all border border-slate-700 flex items-center gap-3"
                  >
                    <Sparkles className="w-5 h-5" />
                    <span>What I Do</span>
                  </a>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500"
          >
            <span className="text-xs font-mono uppercase tracking-wider">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-blue-500"
            />
          </motion.div>
        </section>

        {/* =============================================
             SECTION 2: WHAT I CAN DO
             ============================================= */}
        <section id="what-i-do" className="relative py-32 md:py-48 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[400px] bg-gradient-to-b from-blue-500/10 to-transparent blur-3xl" />
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-center mb-20"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 backdrop-blur-sm mb-6">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider">WHAT I CAN DO</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Eight Core Capabilities
                <br />
                <span className="text-slate-400 font-normal text-2xl md:text-3xl">Engineered for Measurable Outcomes</span>
              </h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                From daily reconciliation to AI-powered marketing intelligence — 
                each capability is a production-ready system, not a prototype.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {[
                {
                  id: 1,
                  icon: RefreshCw,
                  color: "blue",
                  title: "Business Process Automation",
                  tagline: "Repetitive daily operations run automatically",
                  problems: ["Daily sales/payment reconciliation", "Monthly closing & invoice chasing", "Expense approvals & task follow-ups"],
                  solution: "Daily Reconciliation Engine — sales vs collection mismatch detector with exception reports"
                },
                {
                  id: 2,
                  icon: BarChart2,
                  color: "cyan",
                  title: "Business Intelligence & Analytics",
                  tagline: "Decisions from data, not spreadsheets",
                  problems: ["No CEO dashboard or consolidated view", "Hidden margins & weak sales visibility", "No customer retention view"],
                  solution: "CEO Command Center — consolidated business health dashboard"
                },
                {
                  id: 3,
                  icon: TrendingUp,
                  color: "emerald",
                  title: "Digital Measurement & Marketing Intelligence",
                  tagline: "Know what marketing actually returns",
                  problems: ["Unknown campaign ROI & lead source mystery", "No UTM governance", "Broken event tracking"],
                  solution: "Marketing Attribution System — campaign-to-revenue reporting"
                },
                {
                  id: 4,
                  icon: Globe,
                  color: "purple",
                  title: "Websites & Digital Infrastructure",
                  tagline: "On-demand digital foundation",
                  problems: ["No website or slow legacy site", "No lead capture or CRM connection", "Expensive SaaS website lock-in"],
                  solution: "Website in 48–72 hours, custom business sites, CRM-connected sites"
                },
                {
                  id: 5,
                  icon: Users,
                  color: "pink",
                  title: "CRM & Lead Management",
                  tagline: "Never lose an enquiry",
                  problems: ["Leads fall through cracks", "No structured follow-up system", "No pipeline visibility"],
                  solution: "Smart Sales Pipeline — lead capture, auto-assignment, follow-up reminders, conversion reporting"
                },
                {
                  id: 6,
                  icon: Lock,
                  color: "amber",
                  title: "Private Infrastructure & Technology",
                  tagline: "Technology the client owns",
                  problems: ["Locked into SaaS with no data control", "No dedicated internal tools", "Costly monthly per-seat subscriptions"],
                  solution: "Private Business Stack — self-hosted CRM, internal dashboard, private VPS, backups, remote access"
                },
                {
                  id: 7,
                  icon: ZapIcon,
                  color: "orange",
                  title: "Digital Presence & Social Media",
                  tagline: "Consistent visibility without the noise",
                  problems: ["No structured content plan", "Inactive social profiles", "Missing local Google presence"],
                  solution: "Monthly Digital Presence Plan — content calendar, posting, reporting"
                },
                {
                  id: 8,
                  icon: ShieldCheck,
                  color: "rose",
                  title: "Business Excellence & Operational Advisory",
                  tagline: "How the business operates, not just the software",
                  problems: ["Undocumented work & no SOPs", "Unclear team KPIs", "Recurring operational bottlenecks"],
                  solution: "Process Transformation — SOP library, BRD/FRD documents, KPI framework, automation roadmap"
                }
              ].map((cap, i) => (
                <motion.div
                  key={cap.id}
                  variants={cardVariants}
                  className="group relative"
                  style={{ transitionDelay: `${i * 50}ms` }}
                >
                  <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 md:p-8 h-full flex flex-col backdrop-blur-xl hover:border-blue-500/30 transition-all duration-500">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`w-14 h-14 rounded-2xl bg-${cap.color}-500/20 border border-${cap.color}-500/30 flex items-center justify-center mb-6 group-hover:bg-${cap.color}-500/30 transition-all`}
                    >
                      <cap.icon className={`w-7 h-7 text-${cap.color}-400`} />
                    </motion.div>

                    {/* Number Badge */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="mb-4"
                    >
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                        CAPABILITY {cap.id.toString().padStart(2, '0')}
                      </span>
                    </motion.div>

                    <h3 className="text-xl font-bold text-white mb-2">{cap.title}</h3>
                    <p className="text-sm text-slate-400 mb-6 flex-1">{cap.tagline}</p>

                    {/* Problems */}
                    <div className="mb-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">THE PROBLEMS</p>
                      <ul className="space-y-2">
                        {cap.problems.map((problem, pi) => (
                          <motion.li
                            key={pi}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: pi * 0.05 }}
                            className="flex items-start gap-2 text-sm text-slate-300"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                            <span>{problem}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    {/* Solution */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="pt-4 border-t border-slate-800"
                    >
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">THE SOLUTION</p>
                      <p className="text-sm text-white font-medium leading-relaxed">{cap.solution}</p>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* =============================================
             SECTION 3: WHAT IS THE IMPACT
             ============================================= */}
        <section id="impact" className="relative py-32 md:py-48 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[400px] bg-gradient-to-b from-purple-500/10 to-transparent blur-3xl" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl" />
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-center mb-20"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 backdrop-blur-sm mb-6">
                <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider">WHAT IS THE IMPACT</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Measurable Results
                <br />
                <span className="text-slate-400 font-normal text-2xl md:text-3xl">That Compound Over Time</span>
              </h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                Real outcomes from systems deployed across e-commerce, logistics, wellness, and services.
              </p>
            </motion.div>

            {/* Impact Metrics Grid */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
            >
              {[
                { value: "₹3L/mo", label: "Operational Cost Savings", desc: "Recovered through Python, SQL & n8n workflow automation", color: "blue", icon: TrendingUp },
                { value: "90%", label: "Manual Effort Eliminated", desc: "25+ automated workflows replacing operational overhead", color: "cyan", icon: CheckCircle2 },
                { value: "₹1Cr→₹5L", label: "Shipment Losses Cut", desc: "Proactive tracking & fraud detection at Flipkart", color: "emerald", icon: Shield },
                { value: "28%", label: "Conversion Improvement", desc: "Funnel optimization across Meta Ads, Shopify & CRM", color: "purple", icon: LineChart }
              ].map((metric, i) => (
                <motion.div
                  key={metric.label}
                  variants={cardVariants}
                  className="group relative p-6 md:p-8 bg-slate-900/40 border border-slate-800 rounded-3xl hover:border-blue-500/30 transition-all"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`w-14 h-14 rounded-2xl bg-${metric.color}-500/20 border border-${metric.color}-500/30 flex items-center justify-center mb-6`}
                  >
                    <metric.icon className={`w-7 h-7 text-${metric.color}-400`} />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent mb-2"
                  >
                    {metric.value}
                  </motion.div>
                  <h4 className="text-lg font-bold text-white mb-2">{metric.label}</h4>
                  <p className="text-sm text-slate-400">{metric.desc}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Case Studies / Impact Stories */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-8"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">
                Impact Stories
              </h3>

              <motion.div
                variants={containerVariants}
                className="grid md:grid-cols-2 gap-6"
              >
                {[
                  {
                    company: "Flipkart",
                    role: "Executive Data Analyst",
                    period: "Apr 2024 – Apr 2025",
                    metrics: [
                      { label: "Shipment Losses", value: "₹1Cr → ₹5L", change: "-99.5%" },
                      { label: "Customer Satisfaction", value: "6.4 → 9.3/10", change: "+45%" },
                      { label: "Return Rates", value: "-22%", change: "improved" },
                      { label: "Manual Hours Saved", value: "4 hrs/day", change: "automated" }
                    ],
                    tech: ["Pandas", "Power BI", "Google Sheets", "Logistics Analytics"],
                    color: "amber"
                  },
                  {
                    company: "Laiqa Wellness",
                    role: "Business Analyst",
                    period: "Apr 2025 – May 2026",
                    metrics: [
                      { label: "Cost Savings", value: "₹3L/month", change: "automated" },
                      { label: "Manual Effort", value: "-90%", change: "25+ workflows" },
                      { label: "Revenue Growth", value: "2×", change: "AI + analytics" },
                      { label: "Conversion Rate", value: "+28%", change: "funnel optimized" }
                    ],
                    tech: ["n8n", "Meta Ads", "Shopify", "Razorpay", "SQL", "GA4"],
                    color: "cyan"
                  }
                ].map((story, i) => (
                  <motion.div
                    key={story.company}
                    variants={cardVariants}
                    className="group relative bg-slate-900/40 border border-slate-800 rounded-3xl p-6 md:p-8 hover:border-blue-500/30 transition-all"
                  >
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`px-3 py-1 rounded-full bg-${story.color}-500/20 border border-${story.color}-500/30 text-${story.color}-400 text-xs font-bold uppercase tracking-wider`}>
                            {story.company}
                          </span>
                          <span className="text-xs text-slate-500">{story.period}</span>
                        </div>
                        <h4 className="text-xl font-bold text-white">{story.role}</h4>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      {story.metrics.map((m, mi) => (
                        <motion.div
                          key={m.label}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: mi * 0.05 }}
                          className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4"
                        >
                          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">{m.label}</p>
                          <p className="text-2xl font-bold text-white">{m.value}</p>
                          <p className="text-xs text-emerald-400 font-bold uppercase">{m.change}</p>
                        </motion.div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {story.tech.map((t, ti) => (
                        <motion.span
                          key={t}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: ti * 0.03 }}
                          className="px-3 py-1 bg-slate-900/60 border border-slate-700 rounded-full text-xs text-slate-300 font-mono"
                        >
                          {t}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Engagement Model Impact */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className="mt-16"
              >
                <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">
                  How We Deliver Impact — Continuously
                </h3>
                <motion.div
                  variants={containerVariants}
                  className="grid md:grid-cols-3 gap-6"
                >
                  {[
                    { phase: "PHASE 01", title: "One-Time Implementation", desc: "Architect, build, and launch your core operational system in weeks, not months.", icon: Rocket, color: "blue" },
                    { phase: "PHASE 02", title: "Monthly Management", desc: "Systems stay running, reconciled, backed up, and accurate — zero maintenance burden.", icon: Cog, color: "cyan" },
                    { phase: "PHASE 03", title: "Advisory Engagement", desc: "Continuous workflow improvement, KPI refinement, and automation expansion.", icon: TrendingUp, color: "emerald" }
                  ].map((phase, i) => (
                    <motion.div
                      key={phase.phase}
                      variants={cardVariants}
                      className="relative bg-slate-900/40 border border-slate-800 rounded-3xl p-8"
                    >
                      <div className="absolute -top-3 left-8 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full text-xs font-bold text-blue-400">
                        {phase.phase}
                      </div>
                      <div className="pt-4">
                        <div className={`w-14 h-14 rounded-2xl bg-${phase.color}-500/20 border border-${phase.color}-500/30 flex items-center justify-center mb-6`}>
                          <phase.icon className={`w-7 h-7 text-${phase.color}-400`} />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">{phase.title}</h4>
                        <p className="text-slate-400 leading-relaxed">{phase.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* =============================================
             CONTACT / CTA SECTION
             ============================================= */}
        <section id="contact" className="relative py-32 md:py-48 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[400px] bg-gradient-to-b from-blue-500/10 to-transparent blur-3xl" />
          </div>

          <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider">START A CONVERSATION</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Have a business problem
                <br />
                <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                  slowing you down?
                </span>
              </h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                Tell us what's eating your time. We'll review your current operations
                and map out the right system to fix it — no software pitch, just operational clarity.
              </p>

              {formSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 md:p-8 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl"
                >
                  <CheckCircle2 className="w-12 h-12 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">Systems Review Requested</h3>
                  <p className="text-slate-400">We've received your brief. Our team will follow up within 1 business day.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <input
                        className="w-full rounded-xl border border-slate-700 bg-slate-900/50 px-4 py-3 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                        id="name" name="name" placeholder="Jane Doe" required
                      />
                    </div>
                    <div>
                      <input
                        className="w-full rounded-xl border border-slate-700 bg-slate-900/50 px-4 py-3 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                        id="business" name="business" placeholder="Acme Operations Ltd." required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <input
                        className="w-full rounded-xl border border-slate-700 bg-slate-900/50 px-4 py-3 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                        id="email" name="email" placeholder="jane@acme.com" required type="email"
                      />
                    </div>
                    <div>
                      <input
                        className="w-full rounded-xl border border-slate-700 bg-slate-900/50 px-4 py-3 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                        id="budget" name="budget" placeholder="e.g. Q2 launch"
                      />
                    </div>
                  </div>
                  <div>
                    <textarea
                      className="w-full rounded-xl border border-slate-700 bg-slate-900/50 px-4 py-3 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none resize-none"
                      id="problem" name="problem"
                      placeholder="Describe the manual process, reporting gap, or operational bottleneck..."
                      required rows={4}
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-[0_0_30px_rgba(37,99,235,0.4)]"
                  >
                    <span>Request a Systems Review</span>
                    <Send className="w-5 h-5" />
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default Homepage;
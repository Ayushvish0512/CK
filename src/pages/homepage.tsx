import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useState } from "react";
import { ArrowLeft, Send, Sparkles, Target, TrendingUp, BarChart2, Users, Award, Zap, Globe, Lock, RefreshCw, ChevronRight, CheckCircle2, Eye, Crown, Activity, Gauge, Link2, Hash, Layers, TrendingDown, ArrowUpRight, ArrowDownRight, Star, Film, Play, Calendar, Clock, PieChart, Code2, Download, Github, Linkedin, Mail, Shield, MessageSquare, Heart, BookOpen, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Homepage: React.FC = () => {
  const [formSuccess, setFormSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSuccess(true);
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 selection:bg-blue-500/30">
      {/* Floating Back Button */}
      <Link
        to="/"
        className="fixed top-6 left-6 z-[100] p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl text-slate-200 hover:text-white hover:bg-white/10 transition-all shadow-lg hover:shadow-xl"
        aria-label="Go back"
      >
        <ArrowLeft className="w-5 h-5" />
      </Link>

      <Header activePath="/" />
      <main>
        {/* 1. HERO */}
        <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 to-transparent blur-3xl -z-10" />
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  <span className="text-xs font-medium">From manual reconciliation to automated MIS in weeks.</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-slate-500">
                  Business systems that run themselves — so your business runs
                  better.
                </h1>
                <p className="text-lg md:text-xl text-slate-400 max-w-2xl">
                  We identify the operational problems eating your time, then build
                  and implement the systems that solve them — daily reconciliation,
                  measurement, CRM, websites, infrastructure, and SOPs.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <a
                    className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] flex items-center gap-2"
                    href="#contact"
                  >
                    <span>Book a systems review</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    className="px-8 py-3 rounded-full bg-slate-800 hover:bg-slate-700 text-white font-medium transition-all border border-slate-700 flex items-center gap-2"
                    href="#solutions"
                  >
                    <span>View solutions</span>
                  </a>
                </div>
              </div>
              {/* Operational Architecture Bento Preview */}
              <div className="lg:col-span-5">
                <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-blue-400 text-[20px]">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                        </svg>
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                        OPERATIONAL_STATUS // LIVE
                      </span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider border border-blue-500/30">
                      AUTOMATED
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                        RECONCILIATION
                      </span>
                      <span className="text-3xl font-bold text-white mt-1 block">
                        99.8%
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-400 mt-1 block">
                        0 manual hours
                      </span>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                        ATTRIBUTION
                      </span>
                      <span className="text-3xl font-bold text-white mt-1 block">
                        Real-time
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-400 mt-1 block">
                        Campaign-to-ROI
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between text-sm py-2 px-3 rounded-xl bg-slate-900/50 border border-slate-800">
                      <span className="text-slate-400 flex items-center gap-2">
                        <span className="text-blue-400 text-[18px]">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        Daily Sales vs Bank Sync
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        06:00 AM
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm py-2 px-3 rounded-xl bg-slate-900/50 border border-slate-800">
                      <span className="text-slate-400 flex items-center gap-2">
                        <span className="text-blue-400 text-[18px]">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        CRM Lead Auto-Assignment
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        &lt; 30 sec
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm py-2 px-3 rounded-xl bg-slate-900/50 border border-slate-800">
                      <span className="text-slate-400 flex items-center gap-2">
                        <span className="text-blue-400 text-[18px]">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        Private Stack Backup
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Verified
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* 2. THE PROBLEM (Why now) */}
        <section className="py-20 border-y border-slate-800 bg-slate-900/20">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                01 // THE PROBLEM (WHY NOW)
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Operational friction compounds quietly until it stalls growth.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    01 / RECONCILIATION
                  </span>
                  <span className="text-blue-400 text-[24px]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </span>
                </div>
                <p className="text-lg text-slate-200">
                  You spend hours every day reconciling sales, payments, and bank
                  data by hand.
                </p>
              </div>
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    02 / ATTRIBUTION
                  </span>
                  <span className="text-blue-400 text-[24px]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </span>
                </div>
                <p className="text-lg text-slate-200">
                  You spend money on ads but don't know which campaign brings actual
                  customers.
                </p>
              </div>
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    03 / VISIBILITY
                  </span>
                  <span className="text-blue-400 text-[24px]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </span>
                </div>
                <p className="text-lg text-slate-200">
                  You have no consolidated view of profitability, team performance,
                  or operations.
                </p>
              </div>
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    04 / DOCUMENTATION
                  </span>
                  <span className="text-blue-400 text-[24px]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </span>
                </div>
                <p className="text-lg text-slate-200">
                  Your team repeats the same manual work because nothing is
                  documented.
                </p>
              </div>
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-4 md:col-span-2 lg:col-span-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    05 / OWNERSHIP
                  </span>
                  <span className="text-blue-400 text-[24px]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </span>
                </div>
                <p className="text-lg text-slate-200">
                  You rely on SaaS tools you don't own and can't customize.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* 3. WHAT WE SOLVE FOR YOUR BUSINESS (8 capabilities) */}
        <section className="py-20" id="services">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="max-w-3xl mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                02 // WHAT WE SOLVE FOR YOUR BUSINESS
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Eight core operational capabilities engineered for measurable
                outcomes.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Capability 1 */}
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                      CAPABILITY 01
                    </span>
                    <span className="text-slate-400 text-[24px]">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    Business Process Automation
                  </h3>
                  <p className="text-sm text-slate-400 mb-4">
                    Repetitive daily operations run automatically.
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-400 list-disc list-inside">
                    <li>Daily sales/payment reconciliation</li>
                    <li>Monthly closing &amp; invoice chasing</li>
                    <li>Expense approvals &amp; task follow-ups</li>
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Solutions we can build for you
                  </span>
                  <p className="text-sm text-white font-medium">
                    Daily Reconciliation Engine — sales vs collection mismatch
                    detector with exception reports.
                  </p>
                </div>
              </div>
              {/* Capability 2 */}
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                      CAPABILITY 02
                    </span>
                    <span className="text-slate-400 text-[24px]">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    Business Intelligence &amp; Analytics
                  </h3>
                  <p className="text-sm text-slate-400 mb-4">
                    Decisions from data, not spreadsheets.
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-400 list-disc list-inside">
                    <li>No CEO dashboard or consolidated view</li>
                    <li>Hidden margins &amp; weak sales visibility</li>
                    <li>No customer retention view</li>
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Solutions we can build for you
                  </span>
                  <p className="text-sm text-white font-medium">
                    CEO Command Center — consolidated business health dashboard.
                  </p>
                </div>
              </div>
              {/* Capability 3 */}
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                      CAPABILITY 03
                    </span>
                    <span className="text-slate-400 text-[24px]">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    Digital Measurement &amp; Marketing Intelligence
                  </h3>
                  <p className="text-sm text-slate-400 mb-4">
                    Know what marketing actually returns.
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-400 list-disc list-inside">
                    <li>Unknown campaign ROI &amp; lead source mystery</li>
                    <li>No UTM governance</li>
                    <li>Broken event tracking</li>
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Solutions we can build for you
                  </span>
                  <p className="text-sm text-white font-medium">
                    Marketing Attribution System — campaign-to-revenue reporting.
                  </p>
                </div>
              </div>
              {/* Capability 4 */}
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                      CAPABILITY 04
                    </span>
                    <span className="text-slate-400 text-[24px]">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    Websites &amp; Digital Infrastructure
                  </h3>
                  <p className="text-sm text-slate-400 mb-4">
                    On-demand digital foundation.
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-400 list-disc list-inside">
                    <li>No website or slow legacy site</li>
                    <li>No lead capture or CRM connection</li>
                    <li>Expensive SaaS website lock-in</li>
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Solutions we can build for you
                  </span>
                  <p className="text-sm text-white font-medium">
                    Website in 48–72 hours (simple landing/lead-gen), custom
                    business sites, CRM-connected sites.
                  </p>
                </div>
              </div>
              {/* Capability 5 */}
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                      CAPABILITY 05
                    </span>
                    <span className="text-slate-400 text-[24px]">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                      </svg>
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    CRM &amp; Lead Management
                  </h3>
                  <p className="text-sm text-slate-400 mb-4">
                    Never lose an enquiry.
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-400 list-disc list-inside">
                    <li>Leads fall through cracks</li>
                    <li>No structured follow-up system</li>
                    <li>No pipeline visibility</li>
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Solutions we can build for you
                  </span>
                  <p className="text-sm text-white font-medium">
                    Smart Sales Pipeline — lead capture, auto-assignment, follow-up
                    reminders, conversion reporting.
                  </p>
                </div>
              </div>
              {/* Capability 6 */}
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                      CAPABILITY 06
                    </span>
                    <span className="text-slate-400 text-[24px]">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                      </svg>
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    Private Infrastructure &amp; Technology
                  </h3>
                  <p className="text-sm text-slate-400 mb-4">
                    Technology the client owns.
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-400 list-disc list-inside">
                    <li>Locked into SaaS with no data control</li>
                    <li>No dedicated internal tools</li>
                    <li>Costly monthly per-seat subscriptions</li>
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Solutions we can build for you
                  </span>
                  <p className="text-sm text-white font-medium">
                    Private Business Stack — self-hosted CRM, internal dashboard,
                    private VPS on client machine, backups, remote access.
                  </p>
                </div>
              </div>
              {/* Capability 7 */}
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                      CAPABILITY 07
                    </span>
                    <span className="text-slate-400 text-[24px]">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    Digital Presence &amp; Social Media
                  </h3>
                  <p className="text-sm text-slate-400 mb-4">
                    Consistent visibility without the noise.
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-400 list-disc list-inside">
                    <li>No structured content plan</li>
                    <li>Inactive social profiles</li>
                    <li>Missing local Google presence</li>
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Solutions we can build for you
                  </span>
                  <p className="text-sm text-white font-medium">
                    Monthly Digital Presence Plan — content calendar, posting,
                    reporting.
                  </p>
                </div>
              </div>
              {/* Capability 8 */}
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                      CAPABILITY 08
                    </span>
                    <span className="text-slate-400 text-[24px]">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    Business Excellence &amp; Operational Advisory
                  </h3>
                  <p className="text-sm text-slate-400 mb-4">
                    How the business operates, not just the software.
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-400 list-disc list-inside">
                    <li>Undocumented work &amp; no SOPs</li>
                    <li>Unclear team KPIs</li>
                    <li>Recurring operational bottlenecks</li>
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Solutions we can build for you
                  </span>
                  <p className="text-sm text-white font-medium">
                    Process Transformation — SOP library, BRD/FRD documents, KPI
                    framework, automation roadmap.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* 4. PRODUCTIZED SOLUTIONS */}
        <section
          className="py-20 border-y border-slate-800 bg-slate-900/20"
          id="solutions"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="max-w-3xl mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                03 // PRODUCTIZED SOLUTIONS
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Solutions we can build for you
              </h2>
              <p className="text-lg text-slate-400 mt-3">
                Ready-to-deploy operational packages tailored to your exact
                workflow.
              </p>
            </div>
            <div className="space-y-6">
              {/* Solution 1 */}
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <h3 className="text-xl font-bold text-white">
                    Business Operations Control Center
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-bold uppercase tracking-wider text-slate-400">
                    IDEAL FOR: SMEs, distributors, agencies
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      01 / PROBLEM
                    </span>
                    <p className="text-sm text-slate-400">
                      Fragmented spreadsheets for daily sales, expenses, and manual
                      approvals.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                      02 / SOLUTION
                    </span>
                    <p className="text-sm text-slate-200">
                      Centralized view of daily ops: sales, expenses,
                      reconciliation, approvals, KPIs, alerts.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                      03 / OUTCOME
                    </span>
                    <p className="text-sm text-blue-400 font-medium">
                      Real-time operational clarity and exception-based management.
                    </p>
                  </div>
                </div>
              </div>
              {/* Solution 2 */}
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <h3 className="text-xl font-bold text-white">
                    Marketing Intelligence System
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-bold uppercase tracking-wider text-slate-400">
                    IDEAL FOR: D2C brands, service businesses
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      01 / PROBLEM
                    </span>
                    <p className="text-sm text-slate-400">
                      Ad spend without clear attribution or broken conversion
                      tracking.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                      02 / SOLUTION
                    </span>
                    <p className="text-sm text-slate-200">
                      GA4/GTM setup, UTM governance, pixel/conversion tracking,
                      lead-to-revenue attribution.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                      03 / OUTCOME
                    </span>
                    <p className="text-sm text-blue-400 font-medium">
                      Verified ROI per campaign and confident budget allocation.
                    </p>
                  </div>
                </div>
              </div>
              {/* Solution 3 */}
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <h3 className="text-xl font-bold text-white">
                    Smart CRM &amp; Sales Pipeline
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-bold uppercase tracking-wider text-slate-400">
                    IDEAL FOR: Real estate, education, healthcare admin, services
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      01 / PROBLEM
                    </span>
                    <p className="text-sm text-slate-400">
                      Missed enquiries, inconsistent follow-ups, and zero pipeline
                      visibility.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                      02 / SOLUTION
                    </span>
                    <p className="text-sm text-slate-200">
                      Automated lead capture, routing, follow-up reminders, and
                      conversion reporting.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                      03 / OUTCOME
                    </span>
                    <p className="text-sm text-blue-400 font-medium">
                      Higher lead-to-close velocity with zero dropped enquiries.
                    </p>
                  </div>
                </div>
              </div>
              {/* Solution 4 */}
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <h3 className="text-xl font-bold text-white">
                    Private Business Technology Stack
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-bold uppercase tracking-wider text-slate-400">
                    IDEAL FOR: Small businesses, agencies, startups
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      01 / PROBLEM
                    </span>
                    <p className="text-sm text-slate-400">
                      Rising SaaS seat costs and lack of ownership over core
                      business data.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                      02 / SOLUTION
                    </span>
                    <p className="text-sm text-slate-200">
                      Client-owned hosting, self-hosted tools, internal apps, and
                      automated backups.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                      03 / OUTCOME
                    </span>
                    <p className="text-sm text-blue-400 font-medium">
                      Full data sovereignty and predictable, low infrastructure
                      overhead.
                    </p>
                  </div>
                </div>
              </div>
              {/* Solution 5 */}
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <h3 className="text-xl font-bold text-white">
                    Business Process Transformation
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-bold uppercase tracking-wider text-slate-400">
                    IDEAL FOR: Growing companies with operational complexity
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      01 / PROBLEM
                    </span>
                    <p className="text-sm text-slate-400">
                      Tribal knowledge, undocumented workflows, and unclear
                      accountability.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                      02 / SOLUTION
                    </span>
                    <p className="text-sm text-slate-200">
                      SOP library, BRD/FRD documentation, workflow digitization, and
                      KPI frameworks.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                      03 / OUTCOME
                    </span>
                    <p className="text-sm text-blue-400 font-medium">
                      Repeatable, scalable operations that run independently of any
                      single person.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* 5. HOW WE WORK (4 steps) */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="max-w-2xl mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                04 // HOW WE WORK
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                A systematic 4-step engagement model.
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6">
                <span className="text-lg font-bold text-blue-400 block mb-4">
                  01
                </span>
                <h3 className="text-xl font-bold text-white mb-2">
                  Understand your business problem
                </h3>
                <p className="text-sm text-slate-400">
                  Discovery call to map bottlenecks, manual work, and operational
                  goals.
                </p>
              </div>
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6">
                <span className="text-lg font-bold text-blue-400 block mb-4">
                  02
                </span>
                <h3 className="text-xl font-bold text-white mb-2">
                  Identify the right system to build
                </h3>
                <p className="text-sm text-slate-400">
                  Define architecture, data flows, and clear ROI before writing
                  code.
                </p>
              </div>
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6">
                <span className="text-lg font-bold text-blue-400 block mb-4">
                  03
                </span>
                <h3 className="text-xl font-bold text-white mb-2">
                  Build, integrate, implement
                </h3>
                <p className="text-sm text-slate-400">
                  Deploy into your live operations with team training and SOP
                  documentation.
                </p>
              </div>
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6">
                <span className="text-lg font-bold text-blue-400 block mb-4">
                  04
                </span>
                <h3 className="text-xl font-bold text-white mb-2">
                  Monitor, optimize, support
                </h3>
                <p className="text-sm text-slate-400">
                  Ongoing reliability and iteration — monthly or on demand.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* 6. MONTHLY RELATIONSHIPS */}
        <section className="py-20 border-y border-slate-800 bg-slate-900/20">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                05 // MONTHLY RELATIONSHIPS
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Built to last, supported continuously.
              </h2>
            </div>
            {/* 3 Engagement Tiers */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                  PHASE 01
                </span>
                <h3 className="text-xl font-bold text-white mb-2">
                  One-time implementation
                </h3>
                <p className="text-sm text-slate-400">
                  We architect, build, and launch your core operational system.
                </p>
              </div>
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                  PHASE 02
                </span>
                <h3 className="text-xl font-bold text-white mb-2">
                  Monthly management
                </h3>
                <p className="text-sm text-slate-400">
                  We keep your systems running, reconciled, backed up, and accurate.
                </p>
              </div>
              <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                  PHASE 03
                </span>
                <h3 className="text-xl font-bold text-white mb-2">
                  Advisory engagement
                </h3>
                <p className="text-sm text-slate-400">
                  We continuously improve workflows, KPIs, and automation coverage.
                </p>
              </div>
            </div>
            {/* 8 Ongoing Management Areas */}
            <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 md:p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-6">
                8 ONGOING MANAGEMENT AREAS
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800">
                  <span className="text-blue-400 text-[20px]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-slate-200">
                    Business MIS Management
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800">
                  <span className="text-blue-400 text-[20px]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-slate-200">
                    Reconciliation Support
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800">
                  <span className="text-blue-400 text-[20px]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-slate-200">
                    Analytics Management
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800">
                  <span className="text-blue-400 text-[20px]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-slate-200">
                    CRM Management
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800">
                  <span className="text-blue-400 text-[20px]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-slate-200">
                    Website Maintenance
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800">
                  <span className="text-blue-400 text-[20px]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-slate-200">
                    Automation Support
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800">
                  <span className="text-blue-400 text-[20px]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-slate-200">
                    Business Performance Review
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800">
                  <span className="text-blue-400 text-[20px]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-slate-200">
                    Digital Presence Management
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* 7. ABOUT / WHO WE ARE */}
        <section className="py-20" id="about">
          <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-3">
              06 // ABOUT / WHO WE ARE
            </span>
            <blockquote className="text-3xl md:text-4xl font-bold text-white">
              "We don't sell software. We build systems that make businesses work
              better. Every engagement starts with a business problem, not a tool."
            </blockquote>
          </div>
        </section>
        {/* 7.5 PERSONAL PROJECTS */}
        <section className="py-20 border-y border-slate-800 bg-slate-900/20" id="projects">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="max-w-3xl mb-14 text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                07 // PERSONAL PROJECTS
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Project pages I've built
              </h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                My current homepages and project pages — each one a live system built
                to solve a specific problem. Explore them below.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
              <a
                href="/"
                className="group relative block bg-slate-900/30 border border-slate-800 rounded-2xl p-6 hover:bg-slate-900/50 transition-all duration-200"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />
                <span className="text-blue-400 mb-4 block text-[32px]">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </span>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  Agency Homepage
                </h3>
                <p className="text-sm text-slate-400">
                  Business systems and operations agency landing page.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-blue-400 font-medium">
                  Open project
                  <ChevronRight className="w-4 h-4" />
                </span>
              </a>
              <a
                href="#contact"
                className="group relative block bg-slate-900/30 border border-slate-800 rounded-2xl p-6 hover:bg-slate-900/50 transition-all duration-200"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />
                <span className="text-blue-400 mb-4 block text-[32px]">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  Contact &amp; Systems Review
                </h3>
                <p className="text-sm text-slate-400">
                  Systems review enquiry page with engagement models.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-blue-400 font-medium">
                  Open project
                  <ChevronRight className="w-4 h-4" />
                </span>
              </a>
              <a
                href="#projects"
                className="group relative block bg-slate-900/30 border border-slate-800 rounded-2xl p-6 hover:bg-slate-900/50 transition-all duration-200"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />
                <span className="text-blue-400 mb-4 block text-[32px]">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                  </svg>
                </span>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  Project Gallery
                </h3>
                <p className="text-sm text-slate-400">
                  Collection of personal project pages and demos.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-blue-400 font-medium">
                  Open project
                  <ChevronRight className="w-4 h-4" />
                </span>
              </a>
            </div>
            <div className="flex justify-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] active:scale-95"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>
        {/* 8. CONTACT / CTA */}
        <section
          className="py-20 border-t border-slate-800"
          id="contact"
        >
          <div className="max-w-3xl mx-auto px-6 md:px-12">
            <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 md:p-10">
              <div className="mb-8">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
                  07 // START A CONVERSATION
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  Have a business problem slowing you down?
                </h2>
              </div>
              {formSuccess ? (
                <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm">
                  Thank you. Your systems review request has been received. We will
                  respond within 1 business day.
                </div>
              ) : (
                <form className="space-y-5" id="systems-review-form" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5"
                        htmlFor="name"
                      >
                        Name
                      </label>
                      <input
                        className="w-full rounded-xl border border-slate-700 bg-slate-900/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                        id="name"
                        name="name"
                        placeholder="Jane Doe"
                        required=""
                        type="text"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5"
                        htmlFor="business"
                      >
                        Business
                      </label>
                      <input
                        className="w-full rounded-xl border border-slate-700 bg-slate-900/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                        id="business"
                        name="business"
                        placeholder="Acme Operations Ltd."
                        required=""
                        type="text"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5"
                        htmlFor="email"
                      >
                        Email
                      </label>
                      <input
                        className="w-full rounded-xl border border-slate-700 bg-slate-900/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                        id="email"
                        name="email"
                        placeholder="jane@acme.com"
                        required=""
                        type="email"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5"
                        htmlFor="budget"
                      >
                        Budget / Timeline (optional)
                      </label>
                      <input
                        className="w-full rounded-xl border border-slate-700 bg-slate-900/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                        id="budget"
                        name="budget"
                        placeholder="e.g. Q2 launch"
                        type="text"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5"
                      htmlFor="problem"
                    >
                      Main problem
                    </label>
                    <textarea
                      className="w-full rounded-xl border border-slate-700 bg-slate-900/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                      id="problem"
                      name="problem"
                      placeholder="Describe the manual process, reporting gap, or operational bottleneck..."
                      required=""
                      rows={4}
                      defaultValue={""}
                    />
                  </div>
                  <button
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] active:scale-95"
                    type="submit"
                  >
                    <span>Request a systems review</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Homepage;
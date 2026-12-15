import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

<>
  <meta charSet="utf-8" />
  <meta content="width=device-width, initial-scale=1.0" name="viewport" />
  <title>Business Systems &amp; Operations Agency</title>
  <link href="https://fonts.googleapis.com" rel="preconnect" />
  <link crossOrigin="" href="https://fonts.gstatic.com" rel="preconnect" />
  <link
    href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=JetBrains+Mono:wght@400;500;600&display=swap"
    rel="stylesheet"
  />
  <link
    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
    rel="stylesheet"
  />
  <link
    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
    rel="stylesheet"
  />
  <style
    dangerouslySetInnerHTML={{
      __html:
        "\n    body {\n      font-family: 'DM Sans', sans-serif;\n    }\n    .material-symbols-outlined {\n      font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;\n    }\n    .accent-gradient {\n      background: linear-gradient(135deg, hsl(320 70% 65%), hsl(280 60% 70%), hsl(260 50% 75%));\n    }\n    .soft-sm {\n      box-shadow: 0 1px 3px rgba(43, 48, 58, 0.05);\n    }\n    .soft-md {\n      box-shadow: 0 4px 12px rgba(43, 48, 58, 0.07);\n    }\n    .soft-lg {\n      box-shadow: 0 12px 28px rgba(43, 48, 58, 0.09);\n    }\n  "
    }}
  />
  <Header activePath="/" />
  <main>
    {/* 1. HERO */}
    <section className="relative overflow-hidden bg-surface pt-16 pb-20 md:pt-24 md:pb-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-low border border-outline-variant">
              <span className="w-2 h-2 rounded-full accent-gradient" />
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                From manual reconciliation to automated MIS in weeks.
              </span>
            </div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
              Business systems that run themselves — so your business runs
              better.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              We identify the operational problems eating your time, then build
              and implement the systems that solve them — daily reconciliation,
              measurement, CRM, websites, infrastructure, and SOPs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 active:scale-[0.98] soft-sm"
                href="#contact"
              >
                <span>Book a systems review</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </a>
              <a
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant font-label-lg text-label-lg hover:bg-surface-container-low transition-all duration-200 active:scale-[0.98]"
                href="#solutions"
              >
                <span>View solutions</span>
              </a>
            </div>
          </div>
          {/* Operational Architecture Bento Preview */}
          <div className="lg:col-span-5">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-md space-y-5">
              <div className="flex items-center justify-between border-b border-outline-variant pb-4">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[20px]">
                    hub
                  </span>
                  <span className="font-label-md text-label-md text-on-surface">
                    OPERATIONAL_STATUS // LIVE
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm">
                  AUTOMATED
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant">
                  <span className="font-label-sm text-label-sm text-on-surface-variant block">
                    RECONCILIATION
                  </span>
                  <span className="font-headline-sm text-headline-sm text-on-surface mt-1 block">
                    99.8%
                  </span>
                  <span className="font-label-sm text-label-sm text-primary mt-1 block">
                    0 manual hours
                  </span>
                </div>
                <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant">
                  <span className="font-label-sm text-label-sm text-on-surface-variant block">
                    ATTRIBUTION
                  </span>
                  <span className="font-headline-sm text-headline-sm text-on-surface mt-1 block">
                    Real-time
                  </span>
                  <span className="font-label-sm text-label-sm text-primary mt-1 block">
                    Campaign-to-ROI
                  </span>
                </div>
              </div>
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between text-body-sm font-body-sm py-2 px-3 rounded-lg bg-surface border border-outline-variant">
                  <span className="text-on-surface-variant flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-primary">
                      check_circle
                    </span>
                    Daily Sales vs Bank Sync
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface">
                    06:00 AM
                  </span>
                </div>
                <div className="flex items-center justify-between text-body-sm font-body-sm py-2 px-3 rounded-lg bg-surface border border-outline-variant">
                  <span className="text-on-surface-variant flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-primary">
                      check_circle
                    </span>
                    CRM Lead Auto-Assignment
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface">
                    &lt; 30 sec
                  </span>
                </div>
                <div className="flex items-center justify-between text-body-sm font-body-sm py-2 px-3 rounded-lg bg-surface border border-outline-variant">
                  <span className="text-on-surface-variant flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-primary">
                      check_circle
                    </span>
                    Private Stack Backup
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface">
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
    <section className="py-20 bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-12">
          <span className="font-label-md text-label-md text-primary block mb-2">
            01 // THE PROBLEM (WHY NOW)
          </span>
          <h2 className="font-headline-md-mobile text-headline-md-mobile md:font-headline-md md:text-headline-md text-on-surface">
            Operational friction compounds quietly until it stalls growth.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                01 / RECONCILIATION
              </span>
              <span className="material-symbols-outlined text-primary">
                receipt_long
              </span>
            </div>
            <p className="font-body-lg text-body-lg text-on-surface">
              You spend hours every day reconciling sales, payments, and bank
              data by hand.
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                02 / ATTRIBUTION
              </span>
              <span className="material-symbols-outlined text-primary">
                campaign
              </span>
            </div>
            <p className="font-body-lg text-body-lg text-on-surface">
              You spend money on ads but don't know which campaign brings actual
              customers.
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                03 / VISIBILITY
              </span>
              <span className="material-symbols-outlined text-primary">
                analytics
              </span>
            </div>
            <p className="font-body-lg text-body-lg text-on-surface">
              You have no consolidated view of profitability, team performance,
              or operations.
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                04 / DOCUMENTATION
              </span>
              <span className="material-symbols-outlined text-primary">
                content_copy
              </span>
            </div>
            <p className="font-body-lg text-body-lg text-on-surface">
              Your team repeats the same manual work because nothing is
              documented.
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm flex flex-col justify-between gap-4 md:col-span-2 lg:col-span-2">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                05 / OWNERSHIP
              </span>
              <span className="material-symbols-outlined text-primary">
                lock
              </span>
            </div>
            <p className="font-body-lg text-body-lg text-on-surface">
              You rely on SaaS tools you don't own and can't customize.
            </p>
          </div>
        </div>
      </div>
    </section>
    {/* 3. WHAT WE SOLVE FOR YOUR BUSINESS (8 capabilities) */}
    <section className="py-20 bg-surface" id="services">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-14">
          <span className="font-label-md text-label-md text-primary block mb-2">
            02 // WHAT WE SOLVE FOR YOUR BUSINESS
          </span>
          <h2 className="font-headline-md-mobile text-headline-md-mobile md:font-headline-md md:text-headline-md text-on-surface">
            Eight core operational capabilities engineered for measurable
            outcomes.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Capability 1 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-label-sm text-label-sm text-primary">
                  CAPABILITY 01
                </span>
                <span className="material-symbols-outlined text-on-surface-variant">
                  autorenew
                </span>
              </div>
              <h3 className="font-title-lg text-title-lg text-on-surface mb-1">
                Business Process Automation
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                Repetitive daily operations run automatically.
              </p>
              <ul className="space-y-1.5 text-body-sm font-body-sm text-on-surface-variant list-disc list-inside">
                <li>Daily sales/payment reconciliation</li>
                <li>Monthly closing &amp; invoice chasing</li>
                <li>Expense approvals &amp; task follow-ups</li>
              </ul>
            </div>
            <div className="pt-4 border-t border-outline-variant">
              <span className="font-label-sm text-label-sm text-on-surface-variant block mb-1">
                Solutions we can build for you
              </span>
              <p className="font-body-sm text-body-sm text-on-surface font-medium">
                Daily Reconciliation Engine — sales vs collection mismatch
                detector with exception reports.
              </p>
            </div>
          </div>
          {/* Capability 2 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-label-sm text-label-sm text-primary">
                  CAPABILITY 02
                </span>
                <span className="material-symbols-outlined text-on-surface-variant">
                  monitoring
                </span>
              </div>
              <h3 className="font-title-lg text-title-lg text-on-surface mb-1">
                Business Intelligence &amp; Analytics
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                Decisions from data, not spreadsheets.
              </p>
              <ul className="space-y-1.5 text-body-sm font-body-sm text-on-surface-variant list-disc list-inside">
                <li>No CEO dashboard or consolidated view</li>
                <li>Hidden margins &amp; weak sales visibility</li>
                <li>No customer retention view</li>
              </ul>
            </div>
            <div className="pt-4 border-t border-outline-variant">
              <span className="font-label-sm text-label-sm text-on-surface-variant block mb-1">
                Solutions we can build for you
              </span>
              <p className="font-body-sm text-body-sm text-on-surface font-medium">
                CEO Command Center — consolidated business health dashboard.
              </p>
            </div>
          </div>
          {/* Capability 3 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-label-sm text-label-sm text-primary">
                  CAPABILITY 03
                </span>
                <span className="material-symbols-outlined text-on-surface-variant">
                  ads_click
                </span>
              </div>
              <h3 className="font-title-lg text-title-lg text-on-surface mb-1">
                Digital Measurement &amp; Marketing Intelligence
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                Know what marketing actually returns.
              </p>
              <ul className="space-y-1.5 text-body-sm font-body-sm text-on-surface-variant list-disc list-inside">
                <li>Unknown campaign ROI &amp; lead source mystery</li>
                <li>No UTM governance</li>
                <li>Broken event tracking</li>
              </ul>
            </div>
            <div className="pt-4 border-t border-outline-variant">
              <span className="font-label-sm text-label-sm text-on-surface-variant block mb-1">
                Solutions we can build for you
              </span>
              <p className="font-body-sm text-body-sm text-on-surface font-medium">
                Marketing Attribution System — campaign-to-revenue reporting.
              </p>
            </div>
          </div>
          {/* Capability 4 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-label-sm text-label-sm text-primary">
                  CAPABILITY 04
                </span>
                <span className="material-symbols-outlined text-on-surface-variant">
                  language
                </span>
              </div>
              <h3 className="font-title-lg text-title-lg text-on-surface mb-1">
                Websites &amp; Digital Infrastructure
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                On-demand digital foundation.
              </p>
              <ul className="space-y-1.5 text-body-sm font-body-sm text-on-surface-variant list-disc list-inside">
                <li>No website or slow legacy site</li>
                <li>No lead capture or CRM connection</li>
                <li>Expensive SaaS website lock-in</li>
              </ul>
            </div>
            <div className="pt-4 border-t border-outline-variant">
              <span className="font-label-sm text-label-sm text-on-surface-variant block mb-1">
                Solutions we can build for you
              </span>
              <p className="font-body-sm text-body-sm text-on-surface font-medium">
                Website in 48–72 hours (simple landing/lead-gen), custom
                business sites, CRM-connected sites.
              </p>
            </div>
          </div>
          {/* Capability 5 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-label-sm text-label-sm text-primary">
                  CAPABILITY 05
                </span>
                <span className="material-symbols-outlined text-on-surface-variant">
                  group_add
                </span>
              </div>
              <h3 className="font-title-lg text-title-lg text-on-surface mb-1">
                CRM &amp; Lead Management
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                Never lose an enquiry.
              </p>
              <ul className="space-y-1.5 text-body-sm font-body-sm text-on-surface-variant list-disc list-inside">
                <li>Leads fall through cracks</li>
                <li>No structured follow-up system</li>
                <li>No pipeline visibility</li>
              </ul>
            </div>
            <div className="pt-4 border-t border-outline-variant">
              <span className="font-label-sm text-label-sm text-on-surface-variant block mb-1">
                Solutions we can build for you
              </span>
              <p className="font-body-sm text-body-sm text-on-surface font-medium">
                Smart Sales Pipeline — lead capture, auto-assignment, follow-up
                reminders, conversion reporting.
              </p>
            </div>
          </div>
          {/* Capability 6 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-label-sm text-label-sm text-primary">
                  CAPABILITY 06
                </span>
                <span className="material-symbols-outlined text-on-surface-variant">
                  dns
                </span>
              </div>
              <h3 className="font-title-lg text-title-lg text-on-surface mb-1">
                Private Infrastructure &amp; Technology
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                Technology the client owns.
              </p>
              <ul className="space-y-1.5 text-body-sm font-body-sm text-on-surface-variant list-disc list-inside">
                <li>Locked into SaaS with no data control</li>
                <li>No dedicated internal tools</li>
                <li>Costly monthly per-seat subscriptions</li>
              </ul>
            </div>
            <div className="pt-4 border-t border-outline-variant">
              <span className="font-label-sm text-label-sm text-on-surface-variant block mb-1">
                Solutions we can build for you
              </span>
              <p className="font-body-sm text-body-sm text-on-surface font-medium">
                Private Business Stack — self-hosted CRM, internal dashboard,
                private VPS on client machine, backups, remote access.
              </p>
            </div>
          </div>
          {/* Capability 7 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-label-sm text-label-sm text-primary">
                  CAPABILITY 07
                </span>
                <span className="material-symbols-outlined text-on-surface-variant">
                  public
                </span>
              </div>
              <h3 className="font-title-lg text-title-lg text-on-surface mb-1">
                Digital Presence &amp; Social Media
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                Consistent visibility without the noise.
              </p>
              <ul className="space-y-1.5 text-body-sm font-body-sm text-on-surface-variant list-disc list-inside">
                <li>No structured content plan</li>
                <li>Inactive social profiles</li>
                <li>Missing local Google presence</li>
              </ul>
            </div>
            <div className="pt-4 border-t border-outline-variant">
              <span className="font-label-sm text-label-sm text-on-surface-variant block mb-1">
                Solutions we can build for you
              </span>
              <p className="font-body-sm text-body-sm text-on-surface font-medium">
                Monthly Digital Presence Plan — content calendar, posting,
                reporting.
              </p>
            </div>
          </div>
          {/* Capability 8 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-label-sm text-label-sm text-primary">
                  CAPABILITY 08
                </span>
                <span className="material-symbols-outlined text-on-surface-variant">
                  fact_check
                </span>
              </div>
              <h3 className="font-title-lg text-title-lg text-on-surface mb-1">
                Business Excellence &amp; Operational Advisory
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                How the business operates, not just the software.
              </p>
              <ul className="space-y-1.5 text-body-sm font-body-sm text-on-surface-variant list-disc list-inside">
                <li>Undocumented work &amp; no SOPs</li>
                <li>Unclear team KPIs</li>
                <li>Recurring operational bottlenecks</li>
              </ul>
            </div>
            <div className="pt-4 border-t border-outline-variant">
              <span className="font-label-sm text-label-sm text-on-surface-variant block mb-1">
                Solutions we can build for you
              </span>
              <p className="font-body-sm text-body-sm text-on-surface font-medium">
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
      className="py-20 bg-surface-container-low border-y border-outline-variant"
      id="solutions"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-14">
          <span className="font-label-md text-label-md text-primary block mb-2">
            03 // PRODUCTIZED SOLUTIONS
          </span>
          <h2 className="font-headline-md-mobile text-headline-md-mobile md:font-headline-md md:text-headline-md text-on-surface">
            Solutions we can build for you
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-3">
            Ready-to-deploy operational packages tailored to your exact
            workflow.
          </p>
        </div>
        <div className="space-y-6">
          {/* Solution 1 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 soft-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Business Operations Control Center
              </h3>
              <span className="px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant font-label-sm text-label-sm text-on-surface-variant">
                IDEAL FOR: SMEs, distributors, agencies
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 rounded-lg bg-surface border border-outline-variant">
                <span className="font-label-sm text-label-sm text-on-surface-variant block mb-2">
                  01 / PROBLEM
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Fragmented spreadsheets for daily sales, expenses, and manual
                  approvals.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface border border-outline-variant">
                <span className="font-label-sm text-label-sm text-primary block mb-2">
                  02 / SOLUTION
                </span>
                <p className="font-body-sm text-body-sm text-on-surface">
                  Centralized view of daily ops: sales, expenses,
                  reconciliation, approvals, KPIs, alerts.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-primary-fixed border border-outline-variant">
                <span className="font-label-sm text-label-sm text-on-primary-fixed block mb-2">
                  03 / OUTCOME
                </span>
                <p className="font-body-sm text-body-sm text-on-primary-fixed font-medium">
                  Real-time operational clarity and exception-based management.
                </p>
              </div>
            </div>
          </div>
          {/* Solution 2 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 soft-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Marketing Intelligence System
              </h3>
              <span className="px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant font-label-sm text-label-sm text-on-surface-variant">
                IDEAL FOR: D2C brands, service businesses
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 rounded-lg bg-surface border border-outline-variant">
                <span className="font-label-sm text-label-sm text-on-surface-variant block mb-2">
                  01 / PROBLEM
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Ad spend without clear attribution or broken conversion
                  tracking.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface border border-outline-variant">
                <span className="font-label-sm text-label-sm text-primary block mb-2">
                  02 / SOLUTION
                </span>
                <p className="font-body-sm text-body-sm text-on-surface">
                  GA4/GTM setup, UTM governance, pixel/conversion tracking,
                  lead-to-revenue attribution.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-primary-fixed border border-outline-variant">
                <span className="font-label-sm text-label-sm text-on-primary-fixed block mb-2">
                  03 / OUTCOME
                </span>
                <p className="font-body-sm text-body-sm text-on-primary-fixed font-medium">
                  Verified ROI per campaign and confident budget allocation.
                </p>
              </div>
            </div>
          </div>
          {/* Solution 3 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 soft-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Smart CRM &amp; Sales Pipeline
              </h3>
              <span className="px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant font-label-sm text-label-sm text-on-surface-variant">
                IDEAL FOR: Real estate, education, healthcare admin, services
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 rounded-lg bg-surface border border-outline-variant">
                <span className="font-label-sm text-label-sm text-on-surface-variant block mb-2">
                  01 / PROBLEM
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Missed enquiries, inconsistent follow-ups, and zero pipeline
                  visibility.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface border border-outline-variant">
                <span className="font-label-sm text-label-sm text-primary block mb-2">
                  02 / SOLUTION
                </span>
                <p className="font-body-sm text-body-sm text-on-surface">
                  Automated lead capture, routing, follow-up reminders, and
                  conversion reporting.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-primary-fixed border border-outline-variant">
                <span className="font-label-sm text-label-sm text-on-primary-fixed block mb-2">
                  03 / OUTCOME
                </span>
                <p className="font-body-sm text-body-sm text-on-primary-fixed font-medium">
                  Higher lead-to-close velocity with zero dropped enquiries.
                </p>
              </div>
            </div>
          </div>
          {/* Solution 4 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 soft-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Private Business Technology Stack
              </h3>
              <span className="px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant font-label-sm text-label-sm text-on-surface-variant">
                IDEAL FOR: Small businesses, agencies, startups
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 rounded-lg bg-surface border border-outline-variant">
                <span className="font-label-sm text-label-sm text-on-surface-variant block mb-2">
                  01 / PROBLEM
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Rising SaaS seat costs and lack of ownership over core
                  business data.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface border border-outline-variant">
                <span className="font-label-sm text-label-sm text-primary block mb-2">
                  02 / SOLUTION
                </span>
                <p className="font-body-sm text-body-sm text-on-surface">
                  Client-owned hosting, self-hosted tools, internal apps, and
                  automated backups.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-primary-fixed border border-outline-variant">
                <span className="font-label-sm text-label-sm text-on-primary-fixed block mb-2">
                  03 / OUTCOME
                </span>
                <p className="font-body-sm text-body-sm text-on-primary-fixed font-medium">
                  Full data sovereignty and predictable, low infrastructure
                  overhead.
                </p>
              </div>
            </div>
          </div>
          {/* Solution 5 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 soft-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Business Process Transformation
              </h3>
              <span className="px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant font-label-sm text-label-sm text-on-surface-variant">
                IDEAL FOR: Growing companies with operational complexity
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 rounded-lg bg-surface border border-outline-variant">
                <span className="font-label-sm text-label-sm text-on-surface-variant block mb-2">
                  01 / PROBLEM
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Tribal knowledge, undocumented workflows, and unclear
                  accountability.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface border border-outline-variant">
                <span className="font-label-sm text-label-sm text-primary block mb-2">
                  02 / SOLUTION
                </span>
                <p className="font-body-sm text-body-sm text-on-surface">
                  SOP library, BRD/FRD documentation, workflow digitization, and
                  KPI frameworks.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-primary-fixed border border-outline-variant">
                <span className="font-label-sm text-label-sm text-on-primary-fixed block mb-2">
                  03 / OUTCOME
                </span>
                <p className="font-body-sm text-body-sm text-on-primary-fixed font-medium">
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
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-14">
          <span className="font-label-md text-label-md text-primary block mb-2">
            04 // HOW WE WORK
          </span>
          <h2 className="font-headline-md-mobile text-headline-md-mobile md:font-headline-md md:text-headline-md text-on-surface">
            A systematic 4-step engagement model.
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm">
            <span className="font-label-lg text-label-lg text-primary block mb-4">
              01
            </span>
            <h3 className="font-title-lg text-title-lg text-on-surface mb-2">
              Understand your business problem
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Discovery call to map bottlenecks, manual work, and operational
              goals.
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm">
            <span className="font-label-lg text-label-lg text-primary block mb-4">
              02
            </span>
            <h3 className="font-title-lg text-title-lg text-on-surface mb-2">
              Identify the right system to build
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Define architecture, data flows, and clear ROI before writing
              code.
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm">
            <span className="font-label-lg text-label-lg text-primary block mb-4">
              03
            </span>
            <h3 className="font-title-lg text-title-lg text-on-surface mb-2">
              Build, integrate, implement
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Deploy into your live operations with team training and SOP
              documentation.
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm">
            <span className="font-label-lg text-label-lg text-primary block mb-4">
              04
            </span>
            <h3 className="font-title-lg text-title-lg text-on-surface mb-2">
              Monitor, optimize, support
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Ongoing reliability and iteration — monthly or on demand.
            </p>
          </div>
        </div>
      </div>
    </section>
    {/* 6. MONTHLY RELATIONSHIPS */}
    <section className="py-20 bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-12">
          <span className="font-label-md text-label-md text-primary block mb-2">
            05 // MONTHLY RELATIONSHIPS
          </span>
          <h2 className="font-headline-md-mobile text-headline-md-mobile md:font-headline-md md:text-headline-md text-on-surface">
            Built to last, supported continuously.
          </h2>
        </div>
        {/* 3 Engagement Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm">
            <span className="font-label-sm text-label-sm text-primary block mb-2">
              PHASE 01
            </span>
            <h3 className="font-title-lg text-title-lg text-on-surface mb-2">
              One-time implementation
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              We architect, build, and launch your core operational system.
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm">
            <span className="font-label-sm text-label-sm text-primary block mb-2">
              PHASE 02
            </span>
            <h3 className="font-title-lg text-title-lg text-on-surface mb-2">
              Monthly management
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              We keep your systems running, reconciled, backed up, and accurate.
            </p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm">
            <span className="font-label-sm text-label-sm text-primary block mb-2">
              PHASE 03
            </span>
            <h3 className="font-title-lg text-title-lg text-on-surface mb-2">
              Advisory engagement
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              We continuously improve workflows, KPIs, and automation coverage.
            </p>
          </div>
        </div>
        {/* 8 Ongoing Management Areas */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 soft-sm">
          <span className="font-label-md text-label-md text-on-surface-variant block mb-6">
            8 ONGOING MANAGEMENT AREAS
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-surface border border-outline-variant">
              <span className="material-symbols-outlined text-primary text-[20px]">
                table_chart
              </span>
              <span className="font-body-sm text-body-sm text-on-surface font-medium">
                Business MIS Management
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-surface border border-outline-variant">
              <span className="material-symbols-outlined text-primary text-[20px]">
                account_balance
              </span>
              <span className="font-body-sm text-body-sm text-on-surface font-medium">
                Reconciliation Support
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-surface border border-outline-variant">
              <span className="material-symbols-outlined text-primary text-[20px]">
                bar_chart
              </span>
              <span className="font-body-sm text-body-sm text-on-surface font-medium">
                Analytics Management
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-surface border border-outline-variant">
              <span className="material-symbols-outlined text-primary text-[20px]">
                contacts
              </span>
              <span className="font-body-sm text-body-sm text-on-surface font-medium">
                CRM Management
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-surface border border-outline-variant">
              <span className="material-symbols-outlined text-primary text-[20px]">
                web
              </span>
              <span className="font-body-sm text-body-sm text-on-surface font-medium">
                Website Maintenance
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-surface border border-outline-variant">
              <span className="material-symbols-outlined text-primary text-[20px]">
                settings_suggest
              </span>
              <span className="font-body-sm text-body-sm text-on-surface font-medium">
                Automation Support
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-surface border border-outline-variant">
              <span className="material-symbols-outlined text-primary text-[20px]">
                speed
              </span>
              <span className="font-body-sm text-body-sm text-on-surface font-medium">
                Business Performance Review
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-surface border border-outline-variant">
              <span className="material-symbols-outlined text-primary text-[20px]">
                share
              </span>
              <span className="font-body-sm text-body-sm text-on-surface font-medium">
                Digital Presence Management
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* 7. ABOUT / WHO WE ARE */}
    <section className="py-20 bg-surface" id="about">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <span className="font-label-md text-label-md text-primary block mb-3">
          06 // ABOUT / WHO WE ARE
        </span>
        <blockquote className="font-headline-md-mobile text-headline-md-mobile md:font-headline-md md:text-headline-md text-on-surface">
          “We don't sell software. We build systems that make businesses work
          better. Every engagement starts with a business problem, not a tool.”
        </blockquote>
      </div>
    </section>
    {/* 7.5 PERSONAL PROJECTS */}
    <section className="py-20 bg-surface-container-low border-y border-outline-variant" id="projects">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-14 text-center">
          <span className="font-label-md text-label-md text-primary block mb-2">
            07 // PERSONAL PROJECTS
          </span>
          <h2 className="font-headline-md-mobile text-headline-md-mobile md:font-headline-md md:text-headline-md text-on-surface mb-3">
            Project pages I've built
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            My current homepages and project pages — each one a live system built
            to solve a specific problem. Explore them below.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          <a
            href="/"
            className="group relative block bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm hover:soft-md transition-all duration-200"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none" />
            <span className="material-symbols-outlined text-primary mb-4 block text-[32px]">
              home
            </span>
            <h3 className="font-title-lg text-title-lg text-on-surface mb-2 group-hover:text-primary transition-colors">
              Agency Homepage
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Business systems and operations agency landing page.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-primary font-medium">
              Open project<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </span>
          </a>
          <a
            href="#contact"
            className="group relative block bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm hover:soft-md transition-all duration-200"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none" />
            <span className="material-symbols-outlined text-primary mb-4 block text-[32px]">
              contact_page
            </span>
            <h3 className="font-title-lg text-title-lg text-on-surface mb-2 group-hover:text-primary transition-colors">
              Contact &amp; Systems Review
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Systems review enquiry page with engagement models.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-primary font-medium">
              Open project<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </span>
          </a>
          <a
            href="#projects"
            className="group relative block bg-surface-container-lowest border border-outline-variant rounded-xl p-6 soft-sm hover:soft-md transition-all duration-200"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none" />
            <span className="material-symbols-outlined text-primary mb-4 block text-[32px]">
              folder
            </span>
            <h3 className="font-title-lg text-title-lg text-on-surface mb-2 group-hover:text-primary transition-colors">
              Project Gallery
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Collection of personal project pages and demos.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-primary font-medium">
              Open project<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </span>
          </a>
        </div>
        <div className="flex justify-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 active:scale-[0.98] soft-sm"
          >
            <span>View All Projects</span>
            <span className="material-symbols-outlined text-[18px]">
              arrow_forward
            </span>
          </a>
        </div>
      </div>
    </section>
    {/* 8. CONTACT / CTA */}
    <section
      className="py-20 bg-surface-container-low border-t border-outline-variant"
      id="contact"
    >
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-10 soft-md">
          <div className="mb-8">
            <span className="font-label-md text-label-md text-primary block mb-2">
              07 // START A CONVERSATION
            </span>
            <h2 className="font-headline-md-mobile text-headline-md-mobile md:font-headline-md md:text-headline-md text-on-surface">
              Have a business problem slowing you down?
            </h2>
          </div>
          <form className="space-y-5" id="systems-review-form">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  className="block font-label-md text-label-md text-on-surface mb-1.5"
                  htmlFor="name"
                >
                  Name
                </label>
                <input
                  className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-body-md font-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary-fixed focus:outline-none"
                  id="name"
                  name="name"
                  placeholder="Jane Doe"
                  required=""
                  type="text"
                />
              </div>
              <div>
                <label
                  className="block font-label-md text-label-md text-on-surface mb-1.5"
                  htmlFor="business"
                >
                  Business
                </label>
                <input
                  className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-body-md font-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary-fixed focus:outline-none"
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
                  className="block font-label-md text-label-md text-on-surface mb-1.5"
                  htmlFor="email"
                >
                  Email
                </label>
                <input
                  className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-body-md font-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary-fixed focus:outline-none"
                  id="email"
                  name="email"
                  placeholder="jane@acme.com"
                  required=""
                  type="email"
                />
              </div>
              <div>
                <label
                  className="block font-label-md text-label-md text-on-surface mb-1.5"
                  htmlFor="budget"
                >
                  Budget / Timeline (optional)
                </label>
                <input
                  className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-body-md font-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary-fixed focus:outline-none"
                  id="budget"
                  name="budget"
                  placeholder="e.g. Q2 launch"
                  type="text"
                />
              </div>
            </div>
            <div>
              <label
                className="block font-label-md text-label-md text-on-surface mb-1.5"
                htmlFor="problem"
              >
                Main problem
              </label>
              <textarea
                className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-body-md font-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary-fixed focus:outline-none"
                id="problem"
                name="problem"
                placeholder="Describe the manual process, reporting gap, or operational bottleneck..."
                required=""
                rows={4}
                defaultValue={""}
              />
            </div>
            <button
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 active:scale-[0.98] soft-sm"
              type="submit"
            >
              <span>Request a systems review</span>
              <span className="material-symbols-outlined text-[18px]">
                send
              </span>
            </button>
            <div
              className="hidden p-4 rounded-lg bg-primary-fixed text-on-primary-fixed font-body-sm text-body-sm"
              id="form-success"
            >
              Thank you. Your systems review request has been received. We will
              respond within 1 business day.
            </div>
          </form>
        </div>
      </div>
    </section>
  </main>
  <Footer />
</>

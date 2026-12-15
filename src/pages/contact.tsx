import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

<>
  <meta charSet="utf-8" />
  <meta content="width=device-width, initial-scale=1.0" name="viewport" />
  <title>Contact &amp; Systems Review</title>
  <link href="https://fonts.googleapis.com" rel="preconnect" />
  <link crossOrigin="" href="https://fonts.gstatic.com" rel="preconnect" />
  <link
    href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap"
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
        "\n    .soft-sm {\n      box-shadow: 0 1px 3px rgba(43, 48, 58, 0.05);\n    }\n    .soft-md {\n      box-shadow: 0 4px 12px rgba(43, 48, 58, 0.07);\n    }\n    .accent-gradient {\n      background: linear-gradient(135deg, hsl(320 70% 65%), hsl(280 60% 70%), hsl(260 50% 75%));\n    }\n  "
    }}
  />
  <Header activePath="/contact" ctaHref="#review-form" ctaLabel="Discuss your project" />
  {/* Main Content */}
  <main className="flex-1 w-full max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
    {/* Page Header */}
    <section className="max-w-3xl mb-12 md:mb-16">
      <div className="inline-flex items-center gap-2 mb-4">
        <span className="w-2 h-2 rounded-full accent-gradient" />
        <span className="font-label-md text-label-md text-on-surface-variant tracking-wider">
          SYSTEMS REVIEW
        </span>
      </div>
      <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mb-5">
        Have a business problem slowing you down?
      </h1>
      <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
        Tell us what's eating your time. We'll review your current operations
        and map out the right system to fix it — no software pitch, just
        operational clarity.
      </p>
    </section>
    {/* Two-Column Main Section */}
    <section
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
      id="review-form"
    >
      {/* Left Column: Enquiry Form Card */}
      <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 soft-sm">
        <form className="space-y-6" id="systems-review-form">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                className="block font-label-md text-label-md text-on-surface mb-2"
                htmlFor="name"
              >
                Name
              </label>
              <input
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                id="name"
                name="name"
                placeholder="Alex Morgan"
                required=""
                type="text"
              />
            </div>
            <div>
              <label
                className="block font-label-md text-label-md text-on-surface mb-2"
                htmlFor="business-name"
              >
                Business Name
              </label>
              <input
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                id="business-name"
                name="business_name"
                placeholder="Northstar Logistics"
                required=""
                type="text"
              />
            </div>
          </div>
          <div>
            <label
              className="block font-label-md text-label-md text-on-surface mb-2"
              htmlFor="email"
            >
              Email
            </label>
            <input
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
              id="email"
              name="email"
              placeholder="alex@northstar.io"
              required=""
              type="email"
            />
          </div>
          <div>
            <label
              className="block font-label-md text-label-md text-on-surface mb-2"
              htmlFor="main-problem"
            >
              Main problem
            </label>
            <textarea
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors resize-y"
              id="main-problem"
              name="main_problem"
              placeholder="Describe the operational bottleneck, manual work, or visibility gap you want to solve"
              required=""
              rows={4}
              defaultValue={""}
            />
          </div>
          <div>
            <label
              className="block font-label-md text-label-md text-on-surface mb-2"
              htmlFor="budget-timeline"
            >
              Budget / Timeline{" "}
              <span className="text-outline font-normal">(optional)</span>
            </label>
            <select
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
              id="budget-timeline"
              name="budget_timeline"
            >
              <option value="">Select a range or timeline</option>
              <option value="immediate-sprint">Immediate / 2–4 weeks</option>
              <option value="quarter-project">This quarter / $5k – $15k</option>
              <option value="ongoing-ops">Ongoing systems management</option>
              <option value="exploring">Just exploring options</option>
            </select>
          </div>
          <div className="pt-2">
            <button
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-body-md text-body-md font-medium px-6 py-3.5 rounded-lg soft-sm hover:bg-primary-container active:scale-[0.98] transition-all duration-200"
              type="submit"
            >
              <span>Request a systems review</span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </button>
          </div>
        </form>
        {/* Form Success State */}
        <div className="hidden py-8 text-center space-y-4" id="form-success">
          <div className="w-12 h-12 rounded-full bg-surface-container-low text-primary flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-[24px]">
              check_circle
            </span>
          </div>
          <h3 className="font-headline-sm text-headline-sm text-on-surface">
            Systems review requested
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto">
            We've received your operational brief. Our team will review your
            notes and follow up within one business day to schedule your call.
          </p>
        </div>
      </div>
      {/* Right Column: What happens next & Engagement Models */}
      <div className="lg:col-span-5 space-y-6">
        {/* What happens on the call */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 soft-sm">
          <h2 className="font-title-lg text-title-lg text-on-surface mb-6">
            What happens on the call
          </h2>
          <ol className="space-y-6">
            <li className="flex items-start gap-4">
              <span className="font-label-sm text-label-sm text-primary bg-surface-container-low border border-outline-variant rounded-full px-2.5 py-1 shrink-0 mt-0.5">
                01
              </span>
              <div>
                <h3 className="font-body-md text-body-md font-semibold text-on-surface">
                  Understand your business problem
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  We map out where manual work, disconnected tools, or reporting
                  delays are costing you time.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="font-label-sm text-label-sm text-primary bg-surface-container-low border border-outline-variant rounded-full px-2.5 py-1 shrink-0 mt-0.5">
                02
              </span>
              <div>
                <h3 className="font-body-md text-body-md font-semibold text-on-surface">
                  Identify the right system to build
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  We determine the simplest, most reliable architecture to
                  eliminate the bottleneck.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="font-label-sm text-label-sm text-primary bg-surface-container-low border border-outline-variant rounded-full px-2.5 py-1 shrink-0 mt-0.5">
                03
              </span>
              <div>
                <h3 className="font-body-md text-body-md font-semibold text-on-surface">
                  Clear scope &amp; implementation plan
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  You leave with a concrete roadmap, timeline, and transparent
                  engagement options.
                </p>
              </div>
            </li>
          </ol>
        </div>
        {/* Engagement Models Summary Card */}
        <div className="bg-surface-container-low border border-outline-variant rounded-xl p-6 md:p-8">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-title-lg text-title-lg text-on-surface">
              Engagement Models
            </h2>
            <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container-lowest border border-outline-variant rounded-full px-3 py-1">
              FLEXIBLE
            </span>
          </div>
          <div className="divide-y divide-outline-variant">
            <div className="py-3.5 first:pt-0 flex items-center justify-between gap-4">
              <div>
                <p className="font-body-md text-body-md font-medium text-on-surface">
                  One-time implementation
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Scoped system architecture &amp; build
                </p>
              </div>
              <span className="font-label-sm text-label-sm text-primary bg-surface-container-lowest border border-outline-variant rounded-full px-3 py-1 shrink-0">
                Build
              </span>
            </div>
            <div className="py-3.5 flex items-center justify-between gap-4">
              <div>
                <p className="font-body-md text-body-md font-medium text-on-surface">
                  Monthly management
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Monitoring, maintenance &amp; reliability
                </p>
              </div>
              <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container-lowest border border-outline-variant rounded-full px-3 py-1 shrink-0">
                Keep running
              </span>
            </div>
            <div className="py-3.5 last:pb-0 flex items-center justify-between gap-4">
              <div>
                <p className="font-body-md text-body-md font-medium text-on-surface">
                  Advisory engagement
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Ongoing operational strategy &amp; iteration
                </p>
              </div>
              <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container-lowest border border-outline-variant rounded-full px-3 py-1 shrink-0">
                Continuously improve
              </span>
            </div>
          </div>
        </div>
        {/* Trust Note */}
        <div className="flex items-start gap-3 px-2">
          <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">
            verified_user
          </span>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Every engagement starts with a business problem, not a tool.
          </p>
        </div>
      </div>
    </section>
  </main>
  <Footer />
</>

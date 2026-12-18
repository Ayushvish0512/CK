import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect, useRef, lazy, Suspense } from "react";
import React from "react";
const Home = lazy(() => import("./pages/Home"));
const NotFound = lazy(() => import("./pages/404"));
const Index = lazy(() => import("./pages/Index"));
const Profile = lazy(() => import("./pages/profile"));
const SpeakBetter = lazy(() => import("./pages/SpeakBetter"));
const Progress = lazy(() => import("./pages/Progress"));
const Weather = lazy(() => import("./pages/Weather"));
const Wakeup = lazy(() => import("./pages/Wakeup"));
const AboutMe = lazy(() => import("./pages/AboutMe"));
const TinyLLM = lazy(() => import("./pages/TinyLLM"));
const HowItsMakeTinyLLM = lazy(() => import("./pages/HowItsMakeTinyLLM"));
const CapstoneProject2 = lazy(() => import("./pages/CapstoneProject2"));
const PaymentOCR = lazy(() => import("./features/payment-ocr/PaymentOCR"));
const AccountPage = lazy(() => import("./pages/AccountPage"));
const CreditsPurchasePage = lazy(() => import("./pages/CreditsPurchasePage"));
const Contact = lazy(() => import("./pages/contact"));
const Projects = lazy(() => import("./pages/Projects"));
const HowItsMakePaymentOCR = lazy(() => import("./pages/HowItsMakePaymentOCR"));
const Login = lazy(() => import("./features/payment-ocr/Login"));
const MetaAdsProject = lazy(() => import("./pages/MetaAdsProject"));
const WeatherProject = lazy(() => import("./pages/WeatherProject"));
const TextAIProject = lazy(() => import("./pages/TextAIProject"));
const WellnessAIBot = lazy(() => import("./pages/WellnessAIBot"));
const HomePage = lazy(() =>
  import("./components/HomePage").then((m) => ({ default: m.HomePage })),
);
const AboutPage = lazy(() =>
  import("./components/AboutPage").then((m) => ({ default: m.AboutPage })),
);
const PhilosophyPage = lazy(() =>
  import("./components/PhilosophyPage").then((m) => ({ default: m.PhilosophyPage })),
);
const MvpsPage = lazy(() =>
  import("./components/MvpsPage").then((m) => ({ default: m.MvpsPage })),
);
const ImpactPage = lazy(() =>
  import("./components/ImpactPage").then((m) => ({ default: m.ImpactPage })),
);

import FloatingChat from "./components/FloatingChat";
import { AuthProvider, useAuth, ProtectedRoute } from "./features/payment-ocr/AuthContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { BookCallModal } from "./components/BookCallModal";
import { BottomLinks } from "./components/BottomLinks";
import { useDocumentMeta, type DocumentMeta } from "@/hooks/useDocumentMeta";

const queryClient = new QueryClient();

const CANONICAL_BASE = "https://weather-project-k72v.onrender.com";

const canonical = (path: string) => `${CANONICAL_BASE}${path}`;

const BASE_DESCRIPTION =
  "Professional portfolio of Ayush – Specializing in Machine Learning models, Data Analytics, and Full-Stack AI integrations.";

const ROUTE_META: Record<string, DocumentMeta> = {
  "/": {
    title: "Ayush | Machine Learning & Data Analytics Portfolio",
    description: BASE_DESCRIPTION + " Featuring real-time weather prediction engines and interactive AI tools.",
    keywords: "Machine Learning Engineer, Data Analyst Portfolio, Python Developer, FastAPI, React AI, Weather Prediction Model, Scikit-Learn, Gurgaon Developer, Full Stack AI, Data Science Portfolio",
    ogTitle: "Ayush | Machine Learning & Data Analytics",
    ogDescription: "Explore advanced ML models and data-driven applications including real-time weather forecasting and AI coaching.",
    ogImage: "/icon.png",
    twitterTitle: "Ayush | ML & Data Analyst Portfolio",
    twitterDescription: "Building the future of AI-driven analytics. Check out my latest weather prediction engine.",
    canonical: canonical("/"),
  },
  "/homepage": {
    title: "Ayush | Machine Learning & Data Analytics Portfolio",
    description: BASE_DESCRIPTION,
    canonical: canonical("/homepage"),
  },
  "/portfolio": {
    title: "Portfolio | Ayush",
    description: "Explore Ayush's machine learning and data analytics portfolio of AI projects and tools.",
    canonical: canonical("/portfolio"),
  },
  "/picktime": {
    title: "Pick Time | Ayush",
    description: "Scheduling tool by Ayush for booking strategy calls and process revamp sessions.",
    canonical: canonical("/picktime"),
  },
  "/login": {
    title: "Login | Ayush",
    description: "Sign in to your Ayush portfolio account to access Payment OCR and AI tools.",
    canonical: canonical("/login"),
  },
  "/profile": {
    title: "Profile | Ayush",
    description: "User profile and account settings for the Ayush AI portfolio platform.",
    canonical: canonical("/profile"),
  },
  "/speakbetter": {
    title: "SpeakBetter | AI English Tutor",
    description: "SpeakBetter AI English Tutor — real-time speech feedback, daily challenges, and mastery tracking.",
    canonical: canonical("/speakbetter"),
  },
  "/progress": {
    title: "Progress | SpeakBetter",
    description: "Track your SpeakBetter learning streaks, scores, and session history.",
    canonical: canonical("/progress"),
  },
  "/weather": {
    title: "Weather Prediction | Ayush",
    description: "Real-time weather inference dashboard powered by a FastAPI ML backend.",
    canonical: canonical("/weather"),
  },
  "/wake/:appId": {
    title: "Wake Up | Ayush",
    description: "Wake up your AI app instance on demand.",
    canonical: canonical("/wake"),
  },
  "/tinyllm": {
    title: "TinyLLM | Local LLM Builds",
    description: "TinyLLM — localized LLM systems and local AI model builds.",
    canonical: canonical("/tinyllm"),
  },
  "/how-its-make-tiny-llm": {
    title: "How TinyLLM Is Made | Ayush",
    description: "Behind the scenes of TinyLLM local LLM builds and architecture.",
    canonical: canonical("/how-its-make-tiny-llm"),
  },
  "/aboutme": {
    title: "About Me | Ayush",
    description: "About Ayush Vishwakarma — Machine Learning Engineer and Data Analyst.",
    canonical: canonical("/aboutme"),
  },
  "/capstone-project-2": {
    title: "Capstone Project 2 | Ayush",
    description: "Capstone Project 2 — AI-powered project showcase by Ayush.",
    canonical: canonical("/capstone-project-2"),
  },
  "/payment-ocr": {
    title: "Payment OCR | Ayush",
    description: "Payment OCR — AI-powered payment document extraction and reconciliation.",
    canonical: canonical("/payment-ocr"),
  },
  "/account": {
    title: "Account | Ayush",
    description: "Manage your account, credits, and Payment OCR usage.",
    canonical: canonical("/account"),
  },
  "/credits": {
    title: "Credits | Ayush",
    description: "Purchase credits for Payment OCR and AI services.",
    canonical: canonical("/credits"),
  },
  "/how-its-make-payment-ocr": {
    title: "How Payment OCR Works | Ayush",
    description: "Architecture and workflow of the Payment OCR AI pipeline.",
    canonical: canonical("/how-its-make-payment-ocr"),
  },
  "/projects": {
    title: "Projects | Ayush",
    description: "AI and data analytics projects built by Ayush.",
    canonical: canonical("/projects"),
  },
  "/contact": {
    title: "Contact | Ayush",
    description: "Get in touch with Ayush for machine learning and data analytics collaborations.",
    canonical: canonical("/contact"),
  },
  "/about": {
    title: "About | Ayush",
    description: "About Ayush — Machine Learning Engineer and Data Analytics portfolio.",
    canonical: canonical("/about"),
  },
  "/philosophy": {
    title: "Philosophy | Ayush",
    description: "Ayush's philosophy on AI engineering, data analytics, and product design.",
    canonical: canonical("/philosophy"),
  },
  "/mvps": {
    title: "MVPs | Ayush",
    description: "Minimum viable products and AI prototypes by Ayush.",
    canonical: canonical("/mvps"),
  },
  "/impact": {
    title: "Impact | Ayush",
    description: "Impact and outcomes of Ayush's AI and data analytics projects.",
    canonical: canonical("/impact"),
  },
  "/meta-ads-performance": {
    title: "Meta Ads Performance | Ayush",
    description: "Meta Ads performance analytics and campaign insights by Ayush.",
    canonical: canonical("/meta-ads-performance"),
  },
  "/weather-prediction": {
    title: "Weather Prediction ML | Ayush",
    description: "Weather inference dashboard with next-hour, daily, and recursive ML forecasts.",
    canonical: canonical("/weather-prediction"),
  },
  "/text-ai": {
    title: "Text AI | Ayush",
    description: "Text AI project — AI-powered text generation and analysis by Ayush.",
    canonical: canonical("/text-ai"),
  },
  "/wellness-ai": {
    title: "Wellness AI Bot | Ayush",
    description: "Wellness AI Bot — AI coach for wellness and habit tracking.",
    canonical: canonical("/wellness-ai"),
  },
};

const MetaRoute = ({ children, meta }: { children: React.ReactNode; meta: DocumentMeta }) => {
  useDocumentMeta(meta);
  return <>{children}</>;
};

function ScrollManager() {
  const location = useLocation();
  const prevPathname = useRef(location.pathname);
  const isFirst = useRef(true);

  useEffect(() => {
    const pathnameChanged = prevPathname.current !== location.pathname;
    prevPathname.current = location.pathname;

    if (location.hash) {
      const id = location.hash.slice(1);
      let raf = 0;
      let attempts = 0;
      let cancelled = false;
      const tryScroll = () => {
        if (cancelled) return;
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({
            behavior: isFirst.current ? "auto" : "smooth",
            block: "start",
          });
        } else if (attempts++ < 30) {
          raf = requestAnimationFrame(tryScroll);
        }
      };
      raf = requestAnimationFrame(tryScroll);
      isFirst.current = false;
      return () => {
        cancelled = true;
        cancelAnimationFrame(raf);
      };
    }

    if (pathnameChanged || isFirst.current) {
      window.scrollTo(0, 0);
    }
    isFirst.current = false;
  }, [location.pathname, location.hash, location.key]);

  return null;
}

const PortfolioLayout = ({ children }: { children: React.ReactNode }) => {
  const [bookModalOpen, setBookModalOpen] = React.useState(false);
  const [bookModalScope, setBookModalScope] = React.useState('Process Revamp & Automation');

  const handleOpenBookModal = React.useCallback((scope?: string) => {
    if (scope) setBookModalScope(scope);
    setBookModalOpen(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-[#fafafa] font-body">
      <Header
        onOpenBookModal={() => handleOpenBookModal('Strategy Call & Process Revamp')}
      />

      <div className="flex-1">
        <Suspense fallback={<PageFallback />}>{children}</Suspense>
        <BottomLinks />
      </div>

      <Footer
        onOpenBookModal={() => handleOpenBookModal('Strategy Call & Process Revamp')}
      />

      <BookCallModal
        isOpen={bookModalOpen}
        onClose={() => setBookModalOpen(false)}
        initialScope={bookModalScope}
      />
    </div>
  );
};

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Unhandled render error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] p-6">
          <div className="w-full max-w-md border-2 border-[#27272a] bg-[#121214] p-8 brutal-shadow">
            <h1 className="font-headline text-2xl font-black uppercase tracking-tight text-[#fafafa]">
              Something went wrong
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa]">
              This page failed to load. Reload to try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex items-center justify-center border-2 border-[#27272a] bg-[#facc15] px-5 py-3 font-headline text-xs font-bold uppercase transition-colors hover:bg-[#ffffff] hover:text-[#0a0a0a]"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const PageFallback = () => (
  <div
    className="flex min-h-[60vh] items-center justify-center"
    role="status"
    aria-live="polite"
  >
    <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#27272a] border-t-transparent" />
    <span className="sr-only">Loading page…</span>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <ScrollManager />
          <ErrorBoundary>
            <Suspense fallback={<PageFallback />}>
              <Routes>
            {/* Root shows new portfolio homepage */}
            <Route path="/" element={<MetaRoute meta={ROUTE_META["/"]}><PortfolioLayout><HomePage /></PortfolioLayout></MetaRoute>} />
            
            {/* Redirect old /homepage to root */}
            <Route path="/homepage" element={<Navigate to="/" replace />} />
            
            {/* Existing app routes preserved */}
            <Route path="/portfolio" element={<MetaRoute meta={ROUTE_META["/portfolio"]}><Home /></MetaRoute>} />
            <Route path="/picktime" element={<MetaRoute meta={ROUTE_META["/picktime"]}><Index /></MetaRoute>} />
            <Route path="/login" element={<MetaRoute meta={ROUTE_META["/login"]}><Login /></MetaRoute>} />
            <Route path="/profile" element={<MetaRoute meta={ROUTE_META["/profile"]}><Profile /></MetaRoute>} />
            <Route path="/speakbetter" element={<MetaRoute meta={ROUTE_META["/speakbetter"]}><SpeakBetter /></MetaRoute>} />
            <Route path="/progress" element={<MetaRoute meta={ROUTE_META["/progress"]}><Progress /></MetaRoute>} />
            <Route path="/weather" element={<MetaRoute meta={ROUTE_META["/weather"]}><Weather /></MetaRoute>} />
            <Route path="/wake/:appId" element={<MetaRoute meta={ROUTE_META["/wake/:appId"]}><Wakeup /></MetaRoute>} />
            <Route path="/tinyllm" element={<MetaRoute meta={ROUTE_META["/tinyllm"]}><TinyLLM /></MetaRoute>} />
            <Route path="/how-its-make-tiny-llm" element={<MetaRoute meta={ROUTE_META["/how-its-make-tiny-llm"]}><HowItsMakeTinyLLM /></MetaRoute>} />
            <Route path="/aboutme" element={<MetaRoute meta={ROUTE_META["/aboutme"]}><AboutMe /></MetaRoute>} />
            <Route path="/capstone-project-2" element={<MetaRoute meta={ROUTE_META["/capstone-project-2"]}><CapstoneProject2 /></MetaRoute>} />
            <Route 
              path="/payment-ocr" 
              element={
                <MetaRoute meta={ROUTE_META["/payment-ocr"]}>
                  <ProtectedRoute>
                    <PaymentOCR />
                  </ProtectedRoute>
                </MetaRoute>
              } 
            />
            <Route 
              path="/account" 
              element={
                <MetaRoute meta={ROUTE_META["/account"]}>
                  <ProtectedRoute>
                    <AccountPage />
                  </ProtectedRoute>
                </MetaRoute>
              } 
            />
            <Route 
              path="/credits" 
              element={
                <MetaRoute meta={ROUTE_META["/credits"]}>
                  <ProtectedRoute>
                    <CreditsPurchasePage />
                  </ProtectedRoute>
                </MetaRoute>
              } 
            />
            <Route path="/how-its-make-payment-ocr" element={<MetaRoute meta={ROUTE_META["/how-its-make-payment-ocr"]}><HowItsMakePaymentOCR /></MetaRoute>} />
            <Route path="/projects" element={<MetaRoute meta={ROUTE_META["/projects"]}><Projects /></MetaRoute>} />
            <Route path="/contact" element={<MetaRoute meta={ROUTE_META["/contact"]}><Contact /></MetaRoute>} />
            
            {/* New Portfolio Pages */}
            <Route path="/about" element={<MetaRoute meta={ROUTE_META["/about"]}><PortfolioLayout><AboutPage /></PortfolioLayout></MetaRoute>} />
            <Route path="/philosophy" element={<MetaRoute meta={ROUTE_META["/philosophy"]}><PortfolioLayout><PhilosophyPage /></PortfolioLayout></MetaRoute>} />
            <Route path="/mvps" element={<MetaRoute meta={ROUTE_META["/mvps"]}><PortfolioLayout><MvpsPage /></PortfolioLayout></MetaRoute>} />
            <Route path="/impact" element={<MetaRoute meta={ROUTE_META["/impact"]}><PortfolioLayout><ImpactPage /></PortfolioLayout></MetaRoute>} />

            <Route path="/meta-ads-performance" element={<MetaRoute meta={ROUTE_META["/meta-ads-performance"]}><PortfolioLayout><MetaAdsProject /></PortfolioLayout></MetaRoute>} />

            <Route path="/weather-prediction" element={<MetaRoute meta={ROUTE_META["/weather-prediction"]}><PortfolioLayout><WeatherProject /></PortfolioLayout></MetaRoute>} />

            <Route path="/text-ai" element={<MetaRoute meta={ROUTE_META["/text-ai"]}><TextAIProject /></MetaRoute>} />
            <Route path="/wellness-ai" element={<MetaRoute meta={ROUTE_META["/wellness-ai"]}><WellnessAIBot /></MetaRoute>} />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
            </Suspense>
          </ErrorBoundary>
          <FloatingChat />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
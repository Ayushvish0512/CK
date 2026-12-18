import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import React from "react";
import { useAuth, ProtectedRoute } from "./features/payment-ocr/AuthContext";
import Home from "./pages/Home";
import NotFound from "./pages/404";
import Index from "./pages/Index";
import Profile from "./pages/profile";
import SpeakBetter from "./pages/SpeakBetter";
import Progress from "./pages/Progress";
import Weather from "./pages/Weather";
import Wakeup from "./pages/Wakeup";
import AboutMe from "./pages/AboutMe";
import TinyLLM from "./pages/TinyLLM";
import HowItsMakeTinyLLM from "./pages/HowItsMakeTinyLLM";
import CapstoneProject2 from "./pages/CapstoneProject2";
import PaymentOCR from "./features/payment-ocr/PaymentOCR";
import AccountPage from "./pages/AccountPage";
import CreditsPurchasePage from "./pages/CreditsPurchasePage";
import Contact from "./pages/contact";
import Projects from "./pages/Projects";
import HowItsMakePaymentOCR from "./pages/HowItsMakePaymentOCR";
import Login from "./features/payment-ocr/Login";
import FloatingChat from "./components/FloatingChat";
import { AuthProvider } from "./features/payment-ocr/AuthContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { BookCallModal } from "./components/BookCallModal";
import { HomePage } from "./components/HomePage";
import { AboutPage } from "./components/AboutPage";
import { PhilosophyPage } from "./components/PhilosophyPage";
import { MvpsPage } from "./components/MvpsPage";
import { ImpactPage } from "./components/ImpactPage";
import { BottomLinks } from "./components/BottomLinks";
import MetaAdsProject from "./pages/MetaAdsProject";
import WeatherProject from "./pages/WeatherProject";
import TextAIProject from "./pages/TextAIProject";
import WellnessAIBot from "./pages/WellnessAIBot";

const queryClient = new QueryClient();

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
    <div className="min-h-screen flex flex-col bg-[#F4F3EF] text-[#1A1A1A] font-body">
      <Header
        onOpenBookModal={() => handleOpenBookModal('Strategy Call & Process Revamp')}
      />

      <div className="flex-1">
        {children}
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

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <ScrollManager />
          <Routes>
            {/* Root shows new portfolio homepage */}
            <Route path="/" element={
              <PortfolioLayout>
                <HomePage />
              </PortfolioLayout>
            } />
            
            {/* Redirect old /homepage to root */}
            <Route path="/homepage" element={<Navigate to="/" replace />} />
            
            {/* Existing app routes preserved */}
            <Route path="/portfolio" element={<Home />} />
            <Route path="/picktime" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/speakbetter" element={<SpeakBetter />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/wake/:appId" element={<Wakeup />} />
            <Route path="/tinyllm" element={<TinyLLM />} />
            <Route path="/how-its-make-tiny-llm" element={<HowItsMakeTinyLLM />} />
            <Route path="/aboutme" element={<AboutMe />} />
            <Route path="/capstone-project-2" element={<CapstoneProject2 />} />
            <Route 
              path="/payment-ocr" 
              element={
                <ProtectedRoute>
                  <PaymentOCR />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/account" 
              element={
                <ProtectedRoute>
                  <AccountPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/credits" 
              element={
                <ProtectedRoute>
                  <CreditsPurchasePage />
                </ProtectedRoute>
              } 
            />
            <Route path="/how-its-make-payment-ocr" element={<HowItsMakePaymentOCR />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* New Portfolio Pages */}
            <Route path="/about" element={
              <PortfolioLayout>
                <AboutPage />
              </PortfolioLayout>
            } />
            <Route path="/philosophy" element={
              <PortfolioLayout>
                <PhilosophyPage />
              </PortfolioLayout>
            } />
            <Route path="/mvps" element={
              <PortfolioLayout>
                <MvpsPage />
              </PortfolioLayout>
            } />
            <Route path="/impact" element={
              <PortfolioLayout>
                <ImpactPage />
              </PortfolioLayout>
            } />

            <Route path="/meta-ads-performance" element={
              <PortfolioLayout>
                <MetaAdsProject />
              </PortfolioLayout>
            } />

            <Route path="/weather-prediction" element={
              <PortfolioLayout>
                <WeatherProject />
              </PortfolioLayout>
            } />

            <Route path="/text-ai" element={<TextAIProject />} />
            <Route path="/wellness-ai" element={<WellnessAIBot />} />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <FloatingChat />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "./features/payment-ocr/AuthContext";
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
import Homepage from "./pages/homepage";
import Contact from "./pages/contact";
import HowItsMakePaymentOCR from "./pages/HowItsMakePaymentOCR";
import Login from "./features/payment-ocr/Login";
import FloatingChat from "./components/FloatingChat";
import { AuthProvider } from "./features/payment-ocr/AuthContext";

const queryClient = new QueryClient();

function ScrollToTop() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return null;
}

// Protected route wrapper
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  console.log('[ProtectedRoute] loading:', loading, 'user:', user ? user.email : null);
  if (loading) return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" />
    </div>
  );
  if (!user) {
    console.log('[ProtectedRoute] No user, redirecting to /login');
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <ScrollToTop />
          <Routes>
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
            <Route path="/homepage" element={<Homepage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/portfolio" element={<Home />} />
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
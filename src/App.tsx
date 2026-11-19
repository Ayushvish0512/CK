import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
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
import FloatingChat from "./components/FloatingChat";

const queryClient = new QueryClient();

const AppRoutes = () => {
  const location = useLocation();
  const showChat = location.pathname === "/" || location.pathname === "/aboutme";
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/picktime" element={<Index />} />
         <Route path="/profile" element={<Profile />} />
         <Route path="/speakbetter" element={<SpeakBetter />} />
        <Route path="/progress" element={<Progress />} />
         <Route path="/weather" element={<Weather />} />
         <Route path="/wake/:appId" element={<Wakeup />} />
         <Route path="/tinyllm" element={<TinyLLM />} />
         <Route path="/how-its-make-tiny-llm" element={<HowItsMakeTinyLLM />} />
         <Route path="/aboutme" element={<AboutMe />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      {showChat && <FloatingChat />}
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

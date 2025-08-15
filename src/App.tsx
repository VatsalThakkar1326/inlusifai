import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "./components/layout/app-layout";
import Dashboard from "./pages/Dashboard";
import Opportunities from "./pages/Opportunities";
import CRM from "./pages/CRM";
import AIAssistant from "./pages/AIAssistant";
import Documents from "./pages/Documents";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import KeyboardShortcuts from "./pages/KeyboardShortcuts";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Invite from "./pages/Invite";
import { useKeyboardShortcuts } from "./hooks/use-keyboard-shortcuts";

const queryClient = new QueryClient();

const AppContent = () => {
  useKeyboardShortcuts();
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/opportunities" element={<Opportunities />} />
        <Route path="/crm" element={<CRM />} />
        <Route path="/ai" element={<AIAssistant />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/shortcuts" element={<KeyboardShortcuts />} />
        <Route path="/invite" element={<Invite />} />
      </Route>
      <Route path="/welcome" element={<Index />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
      <ReactQueryDevtools initialIsOpen={false} />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

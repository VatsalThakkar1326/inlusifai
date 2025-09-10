import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "./components/layout/app-layout";
import { ProtectedRoute } from "./components/auth/protected-route";
import { AuthRedirect } from "./components/auth/auth-redirect";
import Dashboard from "./pages/Dashboard";
import Opportunities from "./pages/Opportunities";
import CRM from "./pages/CRM";
import AIAssistant from "./pages/AIAssistant";
import Documents from "./pages/Documents";
import Analytics from "./pages/Analytics";
import Resources from "./pages/Resources";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import KeyboardShortcuts from "./pages/KeyboardShortcuts";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Invite from "./pages/Invite";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import { useKeyboardShortcuts } from "./hooks/use-keyboard-shortcuts";

const queryClient = new QueryClient();

const AppContent = () => {
  useKeyboardShortcuts();
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      
      {/* Protected Routes */}
      <Route element={
        <ProtectedRoute>
          <AppLayout />
        </ProtectedRoute>
      }>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/opportunities" element={<Opportunities />} />
        <Route path="/crm" element={<CRM />} />
        <Route path="/ai" element={<AIAssistant />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/shortcuts" element={<KeyboardShortcuts />} />
        <Route path="/invite" element={<Invite />} />
      </Route>

      {/* Auth Routes */}
      <Route path="/login" element={
        <AuthRedirect>
          <Login />
        </AuthRedirect>
      } />
      <Route path="/signup" element={
        <AuthRedirect>
          <Signup />
        </AuthRedirect>
      } />
      <Route path="/forgot-password" element={
        <AuthRedirect>
          <ForgotPassword />
        </AuthRedirect>
      } />
      
      {/* Public Routes */}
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

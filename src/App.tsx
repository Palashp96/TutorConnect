import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import FindTutor from "./pages/FindTutor";
import Auth from "./pages/Auth";
import TutorDashboard from "./pages/TutorDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import Explore from "./pages/Explore";
import Career from "./pages/Career";
import Store from "./pages/Store";
import TutorProfile from "./pages/TutorProfile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/find-tutor" element={<FindTutor />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/tutor-dashboard" element={<TutorDashboard />} />
          <Route path="/student-dashboard" element={<StudentDashboard />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/career" element={<Career />} />
          <Route path="/store" element={<Store />} />
          <Route path="/tutor/:id" element={<TutorProfile />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

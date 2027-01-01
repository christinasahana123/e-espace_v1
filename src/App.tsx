import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence } from "framer-motion";

import Index from "./pages/Index.tsx";
import WhyPage from "./pages/WhyPage.tsx";
import GenesisPage from "./pages/GenesisPage.tsx";
import BoundariesPage from "./pages/BoundariesPage.tsx";
import OfferingsPage from "./pages/OfferingsPage.tsx";
import SchoolKidsPage from "./pages/offerings/SchoolKidsPage.tsx";
import CollegeStudentsPage from "./pages/offerings/CollegeStudentsPage.tsx";
import FamilyGroupPage from "./pages/offerings/FamilyGroupPage.tsx";
import ProfessionalsPage from "./pages/offerings/ProfessionalsPage.tsx";
import CustomizedGroupPage from "./pages/offerings/CustomizedGroupPage.tsx";
import TestimonialsPage from "./pages/TestimonialsPage.tsx";
import GalleryPage from "./pages/GalleryPage.tsx";
import MembershipPage from "./pages/MembershipPage.tsx";
import ContactPage from "./pages/ContactPage.tsx";
import NotFound from "./pages/NotFound.tsx";

import { ScrollToTop } from "./components/ScrollToTop.tsx";

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Index />} />
        <Route path="/why" element={<WhyPage />} />
        <Route path="/why/genesis" element={<GenesisPage />} />
        <Route path="/why/boundaries" element={<BoundariesPage />} />
        <Route path="/offerings" element={<OfferingsPage />} />
        <Route path="/offerings/school-kids" element={<SchoolKidsPage />} />
        <Route path="/offerings/college-students" element={<CollegeStudentsPage />} />
        <Route path="/offerings/family-group" element={<FamilyGroupPage />} />
        <Route path="/offerings/professionals" element={<ProfessionalsPage />} />
        <Route path="/offerings/customized-group" element={<CustomizedGroupPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/membership" element={<MembershipPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <AnimatedRoutes />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

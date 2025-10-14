import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Placeholder from "./pages/Placeholder";
import SiteFooter from "./components/layout/SiteFooter";
import { SiteHeader } from "./components/layout/SiteHeader";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="flex min-h-dvh flex-col">
          <SiteHeader />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/our-story" element={<Placeholder title="Our Story" description="Learn about our mission, values and the people behind Mettle Fairy." />} />
              <Route path="/sustainability" element={<Placeholder title="Sustainability" description="How we reduce plastic, choose ethical sourcing and embrace eco‑friendly packaging." />} />
              <Route path="/b3" element={<Placeholder title="B3 – Break Barriers Beautifully" description="Our movement to empower women and uplift communities." />} />
              <Route path="/products" element={<Placeholder title="Products" description="A curated collection of handmade cold‑process soaps and natural cosmetics." />} />
              <Route path="/contact" element={<Placeholder title="Contact" description="We would love to hear from you. Share feedback, collaborations or enquiries." />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <SiteFooter />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import Facilities from "@/pages/facilities";
import Booking from "@/pages/booking";
import Contact from "@/pages/contact";
import About from "@/pages/about";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <BrowserRouter>
          <nav className="flex gap-4 p-4 bg-black border-b mb-4 items-center justify-center">
            <Link to="/" className="flex items-center gap-2 text-white font-semibold hover:text-golden-light transition-colors">
              <i className="fas fa-home"></i> Home
            </Link>
            <Link to="/facilities" className="flex items-center gap-2 text-white font-semibold hover:text-golden-light transition-colors">
              <i className="fas fa-building"></i> Facilities
            </Link>
            <Link to="/booking" className="flex items-center gap-2 text-white font-semibold hover:text-golden-light transition-colors">
              <i className="fas fa-calendar"></i> Book Now
            </Link>
            <Link to="/contact" className="flex items-center gap-2 text-white font-semibold hover:text-golden-light transition-colors">
              <i className="fas fa-phone"></i> Contact
            </Link>
            <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="ml-4 bg-green-500 hover:bg-green-600 px-6 py-2 rounded-full text-white font-semibold flex items-center gap-2">
              <i className="fab fa-whatsapp"></i> Book Now
            </a>
          </nav>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/facilities" element={<Facilities />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<div className='p-8'><h1 className='text-3xl font-bold mb-4'>404 Not Found</h1></div>} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

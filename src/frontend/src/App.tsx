import { Toaster } from "@/components/ui/sonner";
import About from "./components/About";
import Contact from "./components/Contact";
import Events from "./components/Events";
import Footer from "./components/Footer";
import Groups from "./components/Groups";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import MobileRegisterFAB from "./components/MobileRegisterFAB";
import Navbar from "./components/Navbar";
import Prizes from "./components/Prizes";
import Registration from "./components/Registration";
import Sponsors from "./components/Sponsors";
import Testimonials from "./components/Testimonials";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <Toaster richColors position="top-right" />
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <About />
        <Events />
        <Groups />
        <Prizes />
        <Registration />
        <Testimonials />
        <Sponsors />
        <Contact />
      </main>
      <Footer />
      <MobileRegisterFAB />
    </div>
  );
}

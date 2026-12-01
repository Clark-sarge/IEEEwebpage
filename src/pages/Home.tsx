import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Events } from "@/components/sections/Events";
import { PastEvents } from "@/components/sections/PastEvents";
import { Officers } from "@/components/sections/Officers";
import { JoinUs } from "@/components/sections/JoinUs";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-primary selection:text-white">
      <Navbar />
      
      <main className="flex-1">
        <Hero />
        <About />
        <Events />
        <PastEvents />
        <Officers />
        <JoinUs />
      </main>

      <Footer />
    </div>
  );
}

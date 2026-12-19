import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Systems from "./components/Systems";
import Benefits from "./components/Benefits";
import About from "./components/About";
import Contact from "./components/Contact";
import Founders from "./components/Founders";
import Footer from "./components/Footer";
import PixModal from "./components/PixModal";

export default function App() {
  const [openPix, setOpenPix] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-base-900 text-slate-200">
      <a
        href="#sistemas"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[1000] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-base-950"
      >
        Pular para o conteúdo
      </a>

      <Navbar onOpenPix={() => setOpenPix(true)} />

      <main>
        <Hero />
        <Systems />
        <Benefits />
        <About />
        <Contact onOpenPix={() => setOpenPix(true)} />
        <Founders />
      </main>

      <Footer />

      {openPix && <PixModal onClose={() => setOpenPix(false)} />}
    </div>
  );
}

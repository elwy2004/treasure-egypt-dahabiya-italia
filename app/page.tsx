import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import { Hero, Overview, Welcome } from "@/components/Intro";
import Itinerary from "@/components/Itinerary";
import Highlights from "@/components/Highlights";
import Stays from "@/components/Stays";
import Info from "@/components/Info";
import ContactForm from "@/components/ContactForm";
import { Closing, Footer } from "@/components/Closing";

export default function Home() {
  return (
    <>
      <a href="#programma" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-linen">
        Vai al programma
      </a>
      <Nav />
      <main>
        <Hero />
        <Welcome />
        <Overview />
        <Itinerary />
        <Highlights />
        <Stays />
        <Info />
        <ContactForm />
        <Closing />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}

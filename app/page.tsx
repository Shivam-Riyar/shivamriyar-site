import StatusBar from "@/components/StatusBar";
import Hero from "@/components/Hero";
import { About, Experience, Work, Toolkit, Homelab, Contact } from "@/components/Sections";
import WriteupsTeaser from "@/components/WriteupsTeaser";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <StatusBar />
      <main>
        <Hero />
        <About />
        <Work />
        <Experience />
        <Toolkit />
        <Homelab />
        <WriteupsTeaser />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

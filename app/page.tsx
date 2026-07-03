import StatusBar from "@/components/StatusBar";
import Hero from "@/components/Hero";
import { About, Experience, Work, Skills, Homelab, Contact } from "@/components/Sections";
import WriteupsTeaser from "@/components/WriteupsTeaser";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <StatusBar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Work />
        <WriteupsTeaser />
        <Skills />
        <Homelab />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

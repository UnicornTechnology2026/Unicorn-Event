import Hero from "../components/home/Hero";
import Credentials from "../components/home/Credentials";
import About from "../components/home/About";
import Services from "../components/home/Services";
import Process from "../components/home/Process";
import ClientsMarquee from "../components/home/ClientsMarquee";
import Testimonials from "../components/home/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Credentials /> {/* right after the hero / Explore Our Work block */}
      <About />
      <Services />
      <Process />
      <ClientsMarquee />
      <Testimonials />
    </>
  );
}

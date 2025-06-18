import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <div className="flex flex-col min-h-screen">
        <Header />
        <Hero />
        <Features />
        <Testimonials />
        <div className="mt-auto">
          <Footer />
        </div>
      </div>
    </>
  );
}

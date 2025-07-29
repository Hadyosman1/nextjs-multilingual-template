import Footer from "@/components/Footer";
import Header from "@/components/header/Header";
import AboutUsSection from "@/components/homeSections/AboutUsSection";
import WaveDivider from "@/components/ui/WaveDivider";
import ContactUsSection from "@/components/homeSections/ContactUsSection";
import HeroSection from "@/components/homeSections/HeroSection";
import ServicesSection from "@/components/homeSections/ServicesSection";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Header />
      <main>
        <HeroSection />
        <WaveDivider />
        <AboutUsSection />
        <ServicesSection />
        <ContactUsSection />
      </main>
      <Footer />
    </div>
  );
}

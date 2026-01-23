import HeroSection from "@/components/HeroSection";
import EventDetails from "@/components/EventDetails";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <HeroSection />
      <EventDetails />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;

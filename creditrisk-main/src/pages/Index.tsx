import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import DataOverview from "@/components/DataOverview";
import Methodology from "@/components/Methodology";
import Results from "@/components/Results";
import Conclusion from "@/components/Conclusion";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <ProblemSection />
      <DataOverview />
      <Methodology />
      <Results />
      <Conclusion />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;

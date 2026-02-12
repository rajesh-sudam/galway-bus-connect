import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RoutesSection from "@/components/RoutesSection";
import TransportTips from "@/components/TransportTips";
import IssueForm from "@/components/IssueForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import bgTexture from "@/assets/bg-texture.jpg";

const Index = () => {
  return (
    <div
      className="min-h-screen"
      style={{
        backgroundImage: `url(${bgTexture})`,
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
        backgroundPosition: "center",
      }}
    >
      <Navbar />
      <Hero />
      <div className="backdrop-blur-sm bg-background/70">
        <RoutesSection />
        <TransportTips />
        <IssueForm />
        <FAQ />
      </div>
      <Footer />
    </div>
  );
};

export default Index;

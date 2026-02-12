import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RoutesSection from "@/components/RoutesSection";
import TransportTips from "@/components/TransportTips";
import IssueForm from "@/components/IssueForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <RoutesSection />
      <TransportTips />
      <IssueForm />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Index;

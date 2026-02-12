import Navbar from "@/components/Navbar";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import bgTexture from "@/assets/bg-texture.jpg";

const FAQPage = () => (
  <div className="min-h-screen" style={{ backgroundImage: `url(${bgTexture})`, backgroundSize: "cover", backgroundAttachment: "fixed", backgroundPosition: "center" }}>
    <Navbar />
    <div className="pt-16 backdrop-blur-sm bg-background/70 min-h-screen">
      <FAQ />
    </div>
    <Footer />
  </div>
);

export default FAQPage;

import Navbar from "@/components/Navbar";
import TransportTips from "@/components/TransportTips";
import Footer from "@/components/Footer";
import bgTexture from "@/assets/bg-texture.jpg";

const GuidePage = () => (
  <div className="min-h-screen" style={{ backgroundImage: `url(${bgTexture})`, backgroundSize: "cover", backgroundAttachment: "fixed", backgroundPosition: "center" }}>
    <Navbar />
    <div className="pt-16 backdrop-blur-sm bg-background/70 min-h-screen">
      <TransportTips />
    </div>
    <Footer />
  </div>
);

export default GuidePage;

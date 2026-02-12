import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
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
      <Footer />
    </div>
  );
};

export default Index;

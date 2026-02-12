import heroImage from "@/assets/hero-galway.jpg";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <img
        src={heroImage}
        alt="Aerial view of Galway city with a public bus"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 hero-gradient" />
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="text-primary-foreground/80 uppercase tracking-[0.2em] text-sm font-semibold mb-6 animate-fade-in">
          Office of the Peace Commissioner · Galway
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-extrabold text-primary-foreground mb-6 animate-fade-up text-balance leading-tight">
          Better Bus Services for{" "}
          <span className="text-secondary">Galway</span>
        </h1>
        <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-10 animate-fade-up font-light" style={{ animationDelay: "200ms" }}>
          Learn how to navigate Galway's public transport, understand your rights as a passenger, and report the issues that matter to you.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: "400ms" }}>
          <a
            href="#tips"
            className="px-8 py-4 rounded-lg bg-primary-foreground text-primary font-bold text-lg hover:bg-primary-foreground/90 transition-colors shadow-lg"
          >
            Transport Guide
          </a>
          <a
            href="#report"
            className="px-8 py-4 rounded-lg border-2 border-primary-foreground/40 text-primary-foreground font-bold text-lg hover:bg-primary-foreground/10 transition-colors"
          >
            Report an Issue
          </a>
        </div>
      </div>

      <a
        href="#routes"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground/60 hover:text-primary-foreground transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-8 h-8" />
      </a>
    </section>
  );
}

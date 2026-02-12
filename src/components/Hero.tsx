import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-galway.jpg";
import { ChevronDown, MapPin, BookOpen, AlertTriangle, HelpCircle } from "lucide-react";

const quickLinks = [
  { icon: MapPin, label: "Bus Routes", desc: "View all Galway city routes & timetables", to: "/routes" },
  { icon: BookOpen, label: "Transport Guide", desc: "Tips for using buses, Leap Cards & more", to: "/guide" },
  { icon: AlertTriangle, label: "Report an Issue", desc: "Tell us about problems you're facing", to: "/report" },
  { icon: HelpCircle, label: "FAQ", desc: "Frequently asked questions", to: "/faq" },
];

export default function Hero() {
  return (
    <>
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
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
            <Link
              to="/guide"
              className="px-8 py-4 rounded-lg bg-primary-foreground text-primary font-bold text-lg hover:bg-primary-foreground/90 transition-colors shadow-lg"
            >
              Transport Guide
            </Link>
            <Link
              to="/report"
              className="px-8 py-4 rounded-lg border-2 border-primary-foreground/40 text-primary-foreground font-bold text-lg hover:bg-primary-foreground/10 transition-colors"
            >
              Report an Issue
            </Link>
          </div>
        </div>

        <a
          href="#explore"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground/60 hover:text-primary-foreground transition-colors animate-bounce"
          aria-label="Scroll down"
        >
          <ChevronDown className="w-8 h-8" />
        </a>
      </section>

      <section id="explore" className="py-16 px-4 backdrop-blur-sm bg-background/70">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground text-center mb-10">
            Explore
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {quickLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="group rounded-xl border border-border bg-card p-6 hover:shadow-lg hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                  <item.icon className="w-6 h-6 text-accent-foreground group-hover:text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-card-foreground mb-1">{item.label}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

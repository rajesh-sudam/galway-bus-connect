import { Bus, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { label: "Routes", href: "#routes" },
  { label: "Guide", href: "#tips" },
  { label: "Report Issue", href: "#report" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-foreground/90 backdrop-blur-md border-b border-background/10">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <a href="#" className="flex items-center gap-2 text-background font-display font-bold text-lg">
          <Bus className="w-6 h-6 text-secondary" />
          Galway Transport
        </a>

        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="text-background/70 hover:text-background text-sm font-medium transition-colors">
              {link.label}
            </a>
          ))}
          <a href="#report" className="px-5 py-2 rounded-lg bg-secondary text-secondary-foreground font-semibold text-sm hover:bg-secondary/90 transition-colors">
            Submit Report
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-background" aria-label="Toggle menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-foreground/95 backdrop-blur-md border-t border-background/10 px-4 py-4 space-y-3">
          {links.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setOpen(false)} className="block text-background/80 hover:text-background font-medium py-2">
              {link.label}
            </a>
          ))}
          <a href="#report" onClick={() => setOpen(false)} className="block w-full text-center px-5 py-3 rounded-lg bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90 transition-colors">
            Submit Report
          </a>
        </div>
      )}
    </nav>
  );
}

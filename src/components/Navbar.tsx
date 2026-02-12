import { Bus, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { label: "Home", to: "/" },
  { label: "Routes", to: "/routes" },
  { label: "Guide", to: "/guide" },
  { label: "Report Issue", to: "/report" },
  { label: "FAQ", to: "/faq" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-foreground/90 backdrop-blur-md border-b border-background/10">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-background font-display font-bold text-lg">
          <Bus className="w-6 h-6 text-secondary" />
          Galway Transport
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className={`text-sm font-medium transition-colors ${
                location.pathname === link.to
                  ? "text-secondary"
                  : "text-background/70 hover:text-background"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/report"
            className="px-5 py-2 rounded-lg bg-secondary text-secondary-foreground font-semibold text-sm hover:bg-secondary/90 transition-colors"
          >
            Submit Report
          </Link>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-background" aria-label="Toggle menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-foreground/95 backdrop-blur-md border-t border-background/10 px-4 py-4 space-y-3">
          {links.map((link) => (
            <Link key={link.label} to={link.to} onClick={() => setOpen(false)} className="block text-background/80 hover:text-background font-medium py-2">
              {link.label}
            </Link>
          ))}
          <Link to="/report" onClick={() => setOpen(false)} className="block w-full text-center px-5 py-3 rounded-lg bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90 transition-colors">
            Submit Report
          </Link>
        </div>
      )}
    </nav>
  );
}

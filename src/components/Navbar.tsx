import { Bus } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-foreground/90 backdrop-blur-md border-b border-background/10">
      <div className="max-w-6xl mx-auto flex items-center justify-center px-4 py-3">
        <a href="#" className="flex items-center gap-2 text-background font-display font-bold text-lg">
          <Bus className="w-6 h-6 text-secondary" />
          Galway Transport
        </a>
      </div>
    </nav>
  );
}

import { Bus, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background/80 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Bus className="w-6 h-6 text-secondary" />
              <span className="font-display text-lg font-bold text-background">Galway Transport</span>
            </div>
            <p className="text-sm leading-relaxed">
              An initiative by the Office of the Peace Commissioner, Galway. Working to improve public transport for all residents.
            </p>
          </div>
          <div>
            <h4 className="font-display font-bold text-background mb-4">Useful Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="https://www.buseireann.ie" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">Bus Éireann</a></li>
              <li><a href="https://www.transportforireland.ie" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">Transport for Ireland</a></li>
              <li><a href="https://www.leapcard.ie" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">Leap Card</a></li>
              <li><a href="https://www.galwaycity.ie" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">Galway City Council</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold text-background mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> transport@galway.ie</li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> 091 536 400</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-background/20 pt-6 text-center text-xs">
          © {new Date().getFullYear()} Office of the Peace Commissioner, Galway. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

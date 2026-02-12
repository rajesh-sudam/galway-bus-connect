import { Bus, Clock, MapPin, CreditCard, Phone, AlertTriangle, Users, Leaf } from "lucide-react";

const tips = [
  {
    icon: Bus,
    title: "Know Your Routes",
    description: "Bus Éireann and City Direct operate most Galway routes. Check timetables at buseireann.ie or the TFI Live app for real-time updates.",
  },
  {
    icon: CreditCard,
    title: "Use a Leap Card",
    description: "Save up to 30% on fares with a TFI Leap Card. Top up online, at Centra/Spar shops, or at Ceannt Station.",
  },
  {
    icon: Clock,
    title: "Plan Your Journey",
    description: "Use the TFI Journey Planner at journeyplanner.transportforireland.ie to find the fastest route between any two points.",
  },
  {
    icon: MapPin,
    title: "Find Your Stop",
    description: "Galway has over 400 bus stops. Look for the yellow pole with route numbers, or use Google Maps to locate your nearest stop.",
  },
  {
    icon: Phone,
    title: "Download TFI Live",
    description: "The free TFI Live app shows real-time bus arrivals, service alerts, and route maps — essential for Galway commuters.",
  },
  {
    icon: Users,
    title: "Concession Fares",
    description: "Students, seniors, and children qualify for reduced fares. Under-19s now travel free on all subsidised public transport with Young Adult Leap Card.",
  },
  {
    icon: AlertTriangle,
    title: "Service Alerts",
    description: "Follow @BusEireann and @GalwayCityBus on X/Twitter for live service disruptions, diversions, and weather-related cancellations.",
  },
  {
    icon: Leaf,
    title: "Go Green",
    description: "Taking the bus instead of driving reduces your carbon footprint by up to 45%. Every journey counts toward a cleaner Galway.",
  },
];

export default function TransportTips() {
  return (
    <section id="tips" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-semibold tracking-wide uppercase mb-4">
            Travel Smart
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Your Guide to Galway Public Transport
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Everything you need to know to navigate the city with ease.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tips.map((tip, i) => (
            <div
              key={tip.title}
              className="group rounded-xl border border-border bg-card p-6 hover:shadow-lg hover:border-primary/30 transition-all duration-300"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <tip.icon className="w-6 h-6 text-accent-foreground group-hover:text-primary-foreground" />
              </div>
              <h3 className="font-display text-lg font-bold mb-2 text-card-foreground">{tip.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

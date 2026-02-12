import { MapPin, Clock, ExternalLink } from "lucide-react";

const routes = [
  { number: "401", name: "Salthill – Eyre Square – Parkmore", frequency: "Every 15 min", color: "bg-primary" },
  { number: "402", name: "Seacrest – Eyre Square – Merlin Park", frequency: "Every 20 min", color: "bg-secondary" },
  { number: "404", name: "Oranmore – Eyre Square – Newcastle", frequency: "Every 30 min", color: "bg-primary" },
  { number: "405", name: "Ballinfoile – Eyre Square – Rahoon", frequency: "Every 20 min", color: "bg-secondary" },
  { number: "409", name: "GMIT – Eyre Square – Knocknacarra", frequency: "Every 25 min", color: "bg-primary" },
  { number: "414", name: "Oranmore – Briarhill – UCHG", frequency: "Every 30 min", color: "bg-secondary" },
];

export default function RoutesSection() {
  return (
    <section id="routes" className="py-20 px-4 bg-muted">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-wide uppercase mb-4">
            Key Routes
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Galway City Bus Routes
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            The most popular bus routes serving Galway city and suburbs. All operated by Bus Éireann.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {routes.map((route) => (
            <div
              key={route.number}
              className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 hover:shadow-md transition-shadow"
            >
              <div className={`${route.color} text-primary-foreground rounded-lg w-14 h-14 flex items-center justify-center font-display font-bold text-xl shrink-0`}>
                {route.number}
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-card-foreground text-sm leading-snug mb-1.5">{route.name}</h3>
                <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{route.frequency}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://www.buseireann.ie/inner.php?id=406"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
          >
            View all routes & timetables on Bus Éireann
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

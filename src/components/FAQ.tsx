import { HelpCircle } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    q: "What is the 90-minute fare?",
    a: "With a Leap Card, you can transfer between buses within 90 minutes of your first tap for free. This applies to all TFI-subsidised services in Galway.",
  },
  {
    q: "How do I get a Leap Card?",
    a: "You can purchase a Leap Card online at leapcard.ie, at Ceannt Station, or at most Centra and Spar shops. Student and child versions are also available.",
  },
  {
    q: "Are buses accessible for wheelchair users?",
    a: "All Bus Éireann city services in Galway use low-floor, wheelchair-accessible vehicles. Priority seating and wheelchair spaces are available on every bus.",
  },
  {
    q: "What happens if my bus doesn't show up?",
    a: "You can report no-show buses using the form on this website. You can also contact Bus Éireann customer service at 0818 836 611 or via their website.",
  },
  {
    q: "Do buses run on Sundays and bank holidays?",
    a: "Yes, but with reduced frequency. Sunday and bank holiday timetables are available on the Bus Éireann website and the TFI Live app.",
  },
  {
    q: "Is there a bus to Galway Airport?",
    a: "There is currently no scheduled bus service to Galway Airport (Carnmore). The closest bus stop is on the N17, served by some Citylink and Bus Éireann inter-city routes.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 px-4 bg-background">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-semibold tracking-wide uppercase mb-4">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-xl border border-border bg-card overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-accent/50 transition-colors"
              >
                <span className="font-semibold text-card-foreground pr-4">{faq.q}</span>
                <HelpCircle className={`w-5 h-5 shrink-0 text-muted-foreground transition-transform ${open === i ? "rotate-45" : ""}`} />
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-muted-foreground leading-relaxed animate-fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

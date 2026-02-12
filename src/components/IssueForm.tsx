import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

const issueSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  category: z.string().min(1, "Please select a category"),
  route: z.string().trim().max(50).optional(),
  message: z.string().trim().min(10, "Please describe your issue in at least 10 characters").max(2000),
});

type IssueForm = z.infer<typeof issueSchema>;

const categories = [
  "Late / No Show",
  "Overcrowding",
  "Route Change Request",
  "Bus Stop Issue",
  "Driver Complaint",
  "Accessibility",
  "Fare / Leap Card Issue",
  "Safety Concern",
  "Other",
];

export default function IssueForm() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof IssueForm, string>>>({});
  const [form, setForm] = useState<IssueForm>({
    name: "",
    email: "",
    category: "",
    route: "",
    message: "",
  });

  const handleChange = (field: keyof IssueForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = issueSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof IssueForm, string>> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof IssueForm;
        fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setSubmitted(true);
    toast({
      title: "Issue Submitted",
      description: "Thank you for helping us improve Galway transport!",
    });
  };

  if (submitted) {
    return (
      <section id="report" className="py-20 px-4 bg-muted">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-4 font-display">Thank You!</h2>
          <p className="text-muted-foreground text-lg mb-6">
            Your issue has been recorded. The Peace Commissioner's office will review it and work with transport providers to address your concerns.
          </p>
          <button
            onClick={() => { setSubmitted(false); setForm({ name: "", email: "", category: "", route: "", message: "" }); }}
            className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
          >
            Submit Another Issue
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="report" className="py-20 px-4 bg-muted">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-semibold tracking-wide uppercase mb-4">
            Your Voice Matters
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-display">
            Report a Transport Issue
          </h2>
          <p className="text-muted-foreground text-lg">
            Help us identify and fix problems with Galway's bus services. Every report is reviewed by the Peace Commissioner's office.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-card rounded-2xl border border-border p-8 shadow-sm space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-card-foreground mb-2">Your Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition"
                placeholder="John Murphy"
              />
              {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold text-card-foreground mb-2">Email Address *</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition"
                placeholder="john@example.ie"
              />
              {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-card-foreground mb-2">Issue Category *</label>
              <select
                value={form.category}
                onChange={(e) => handleChange("category", e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition"
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && <p className="text-destructive text-sm mt-1">{errors.category}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold text-card-foreground mb-2">Bus Route (optional)</label>
              <input
                type="text"
                value={form.route}
                onChange={(e) => handleChange("route", e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition"
                placeholder="e.g. 404, 405"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-card-foreground mb-2">Describe Your Issue *</label>
            <textarea
              value={form.message}
              onChange={(e) => handleChange("message", e.target.value)}
              rows={5}
              className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition resize-none"
              placeholder="Please describe the issue you experienced, including the date, time, and location if possible..."
            />
            {errors.message && <p className="text-destructive text-sm mt-1">{errors.message}</p>}
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-primary text-primary-foreground font-bold text-lg hover:bg-primary/90 transition-colors"
          >
            <Send className="w-5 h-5" />
            Submit Your Report
          </button>
        </form>
      </div>
    </section>
  );
}

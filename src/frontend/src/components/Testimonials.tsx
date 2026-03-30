import { Quote } from "lucide-react";
import { motion } from "motion/react";

const testimonials = [
  {
    quote:
      "My daughter won the singing competition and it completely transformed her confidence. JTL gave her a stage that changed her life!",
    name: "Priya Sharma",
    role: "Parent — DPS Visakhapatnam",
    emoji: "👩",
  },
  {
    quote:
      "The chess tournament was incredibly well-organized. My son competed against kids from 20 schools and came back a champion. Truly a premium event!",
    name: "Rajesh Kumar",
    role: "Parent — Oakridge International",
    emoji: "👨",
  },
  {
    quote:
      "Participating in the dance category was the best decision. The energy, the crowd, and the professional stage — nothing like it in Vizag!",
    name: "Ananya Reddy",
    role: "Student, Class 8 — Sri Chaitanya",
    emoji: "👧",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label mb-3">What They Say</p>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-foreground uppercase tracking-tight">
            Parent & Student Stories
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-background border border-border rounded-2xl p-7 card-hover relative"
              data-ocid={`testimonials.item.${i + 1}`}
            >
              <Quote className="w-8 h-8 text-primary/30 mb-4" />
              <p className="text-foreground/90 text-sm leading-relaxed mb-6 italic">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-xl">
                  {t.emoji}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    {t.name}
                  </p>
                  <p className="text-muted-foreground text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { School, Trophy, Users } from "lucide-react";
import { motion } from "motion/react";

const stats = [
  {
    icon: Users,
    value: "500+",
    label: "Students Participating",
  },
  {
    icon: School,
    value: "20+",
    label: "Schools Joining",
  },
  {
    icon: Trophy,
    value: "₹50,000+",
    label: "in Prize Money",
  },
];

export default function Highlights() {
  return (
    <section className="py-8 bg-card border-y border-border relative overflow-hidden">
      {/* Gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-center justify-center gap-4 py-4"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="font-display font-extrabold text-2xl sm:text-3xl gradient-text leading-tight">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm font-medium">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

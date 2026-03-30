import { Heart, Rocket, Star } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: Heart,
    title: "Build Confidence",
    desc: "Step on stage, face the crowd, and discover the power within. Every performance builds unshakeable self-belief.",
  },
  {
    icon: Rocket,
    title: "Gain Exposure",
    desc: "Perform in front of thousands, get noticed by talent scouts, and open doors to incredible opportunities.",
  },
  {
    icon: Star,
    title: "Develop Skills",
    desc: "From sports to arts to academics — sharpen your abilities in a competitive yet nurturing environment.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">About The Event</p>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-foreground uppercase tracking-tight mb-6">
            Junior Talent League
          </h2>
          <p className="text-muted-foreground text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
            A platform for students in{" "}
            <span className="text-primary font-semibold">Grades 1–9</span> to
            showcase their extraordinary talent in sports, arts, and academics.
            We believe every child is a star — JTL 2026 is their stage.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-card border border-border rounded-2xl p-8 card-hover text-center"
            >
              <div
                className="w-16 h-16 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center mx-auto mb-5 animate-float"
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                <f.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mb-3">
                {f.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

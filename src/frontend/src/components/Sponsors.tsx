import { motion } from "motion/react";

export default function Sponsors() {
  return (
    <section className="py-16 bg-background border-t border-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="section-label mb-2">Presented By</p>
          <h2 className="font-display font-bold text-2xl text-foreground uppercase tracking-tight">
            Our Sponsors
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-5">
          {[
            "Gold Sponsor",
            "Silver Sponsor",
            "Bronze Sponsor",
            "Media Partner",
            "Associate Sponsor",
          ].map((label, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="w-40 h-20 bg-card border border-border rounded-xl flex items-center justify-center hover:border-primary/40 transition-colors"
              data-ocid={`sponsors.item.${i + 1}`}
            >
              <span className="text-muted-foreground text-xs font-medium text-center px-2">
                {label}
              </span>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-muted-foreground text-sm mt-6">
          Interested in sponsoring?{" "}
          <a href="#contact" className="text-primary hover:underline">
            Contact us
          </a>
        </p>
      </div>
    </section>
  );
}

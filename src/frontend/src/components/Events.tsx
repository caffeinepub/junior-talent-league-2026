import { motion } from "motion/react";

const categories = [
  {
    icon: "🎤",
    title: "Singing",
    desc: "Solo and group performances showcasing vocal talent across all music genres.",
  },
  {
    icon: "💃",
    title: "Dance",
    desc: "Classical, western, folk, and freestyle dance competitions for all skill levels.",
  },
  {
    icon: "⚽",
    title: "Sports",
    desc: "Cricket, basketball, volleyball, and athletics events to find future champions.",
  },
  {
    icon: "🎭",
    title: "Skits & Fashion Show",
    desc: "Creative drama, storytelling performances, and a glamorous runway showcase.",
  },
  {
    icon: "🧠",
    title: "Quiz, Chess & GK",
    desc: "Mind-sharpening competitions testing general knowledge, strategy, and quick thinking.",
  },
];

export default function Events() {
  return (
    <section id="events" className="py-20 sm:py-28 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label mb-3">What's In Store</p>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-foreground uppercase tracking-tight">
            Explore Talent Categories
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-background border border-border rounded-2xl p-7 card-hover group"
              data-ocid={`events.item.${i + 1}`}
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {cat.icon}
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mb-2">
                {cat.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {cat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

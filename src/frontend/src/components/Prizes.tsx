import { motion } from "motion/react";

const prizes = [
  {
    icon: "🏆",
    title: "iPads for Winners",
    desc: "Top performers in each category win the latest iPad — the ultimate reward for excellence.",
    highlight: true,
  },
  {
    icon: "💰",
    title: "Cash Prizes",
    desc: "Win cash prizes totaling up to ₹50,000 distributed across all event categories.",
    highlight: true,
  },
  {
    icon: "🥇",
    title: "Medals & Certificates",
    desc: "Every participant receives a certificate. Winners take home gold, silver & bronze medals.",
    highlight: false,
  },
  {
    icon: "👕",
    title: "Free Event Jersey",
    desc: "All registered participants receive an exclusive JTL 2026 event jersey to keep forever.",
    highlight: false,
  },
];

export default function Prizes() {
  return (
    <section
      id="prizes"
      className="py-20 sm:py-28 bg-card relative overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, oklch(0.76 0.115 75 / 0.15) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label mb-3">Big Rewards Await</p>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-foreground uppercase tracking-tight mb-4">
            Win <span className="gradient-text">BIG</span> at JTL!
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Compete, perform, and take home amazing prizes. The bigger the
            stage, the bigger the reward.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {prizes.map((prize, i) => (
            <motion.div
              key={prize.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className={`relative rounded-2xl p-7 border card-hover ${
                prize.highlight
                  ? "bg-gradient-to-br from-primary/10 to-primary/5 border-primary/40"
                  : "bg-background border-border"
              }`}
              data-ocid={`prizes.item.${i + 1}`}
            >
              {prize.highlight && (
                <div className="absolute top-4 right-4">
                  <span className="section-label text-[10px] bg-primary/20 border border-primary/40 px-2 py-1 rounded-full">
                    Top Prize
                  </span>
                </div>
              )}
              <div className="text-5xl mb-4">{prize.icon}</div>
              <h3
                className={`font-display font-bold text-xl mb-2 ${prize.highlight ? "gradient-text" : "text-foreground"}`}
              >
                {prize.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {prize.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Total prize banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 text-center py-6 px-8 rounded-2xl border border-primary/40 bg-primary/10 gold-glow"
        >
          <p className="text-muted-foreground text-sm uppercase tracking-widest font-semibold mb-1">
            Total Prize Pool
          </p>
          <p className="font-display font-extrabold text-4xl sm:text-5xl gradient-text">
            ₹50,000+
          </p>
          <p className="text-muted-foreground text-sm mt-1">
            Plus iPads, Jerseys & Certificates for every participant
          </p>
        </motion.div>
      </div>
    </section>
  );
}

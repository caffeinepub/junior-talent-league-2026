import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "motion/react";

const groupA = [
  { icon: "🎨", name: "Drawing / Coloring" },
  { icon: "🎵", name: "Rhymes Recitation" },
  { icon: "👗", name: "Fancy Dress" },
  { icon: "🏃", name: "Running (50m)" },
  { icon: "💃", name: "Simple Dance" },
  { icon: "📖", name: "Storytelling" },
  { icon: "😄", name: "Kids Comedy Show" },
];

const groupB = [
  { icon: "🖌️", name: "Drawing / Painting" },
  { icon: "🧠", name: "Quiz (Basic GK)" },
  { icon: "♟️", name: "Chess" },
  { icon: "🏃", name: "Running (100m / Relay)" },
  { icon: "🎤", name: "Singing" },
  { icon: "💃", name: "Dancing" },
  { icon: "🎙️", name: "Public Speaking" },
  { icon: "✍️", name: "Handwriting Competition" },
  { icon: "🎭", name: "Skits" },
];

const groupCSports = [
  { icon: "🏏", name: "Cricket" },
  { icon: "🏀", name: "Basketball" },
  { icon: "🏐", name: "Volleyball" },
  { icon: "🏃", name: "Running (100m)" },
  { icon: "🏃", name: "Running (200m)" },
];

const groupCSkills = [
  { icon: "🗣️", name: "Debate" },
  { icon: "📚", name: "Advanced Quiz" },
  { icon: "♟️", name: "Chess" },
  { icon: "🌍", name: "GK Competition" },
];

const groupCTalent = [
  { icon: "🎤", name: "Singing" },
  { icon: "💃", name: "Dance" },
  { icon: "🎸", name: "Instrumental Music" },
  { icon: "🎭", name: "Skits" },
  { icon: "👗", name: "Fashion Show" },
];

function ActivityBadge({ icon, name }: { icon: string; name: string }) {
  return (
    <div className="flex items-center gap-2 bg-background border border-border rounded-xl px-4 py-3 text-sm font-medium text-foreground hover:border-primary/50 hover:bg-primary/5 transition-all">
      <span className="text-lg">{icon}</span>
      <span>{name}</span>
    </div>
  );
}

export default function Groups() {
  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label mb-3">Age-wise Grouping</p>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-foreground uppercase tracking-tight">
            Group-wise Participation
          </h2>
        </motion.div>

        <Tabs defaultValue="a" className="w-full">
          <TabsList className="w-full grid grid-cols-3 bg-card border border-border mb-8 h-auto rounded-2xl p-1">
            <TabsTrigger
              value="a"
              className="rounded-xl py-3 font-display font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              data-ocid="groups.tab"
            >
              <span className="hidden sm:inline">Group A · </span>Classes 1–3
            </TabsTrigger>
            <TabsTrigger
              value="b"
              className="rounded-xl py-3 font-display font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              data-ocid="groups.tab"
            >
              <span className="hidden sm:inline">Group B · </span>Classes 4–6
            </TabsTrigger>
            <TabsTrigger
              value="c"
              className="rounded-xl py-3 font-display font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              data-ocid="groups.tab"
            >
              <span className="hidden sm:inline">Group C · </span>Classes 7–9
            </TabsTrigger>
          </TabsList>

          <TabsContent value="a">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-card border border-border rounded-2xl p-6"
            >
              <p className="text-muted-foreground text-sm mb-5 font-medium">
                🌟 Group A — Classes 1 to 3 · Fun, creative, and age-appropriate
                activities
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {groupA.map((a) => (
                  <ActivityBadge key={a.name} {...a} />
                ))}
              </div>
            </motion.div>
          </TabsContent>

          <TabsContent value="b">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-card border border-border rounded-2xl p-6"
            >
              <p className="text-muted-foreground text-sm mb-5 font-medium">
                🚀 Group B — Classes 4 to 6 · Skill-building and competitive
                events
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {groupB.map((a) => (
                  <ActivityBadge key={a.name} {...a} />
                ))}
              </div>
            </motion.div>
          </TabsContent>

          <TabsContent value="c">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-card border border-border rounded-2xl p-6 space-y-6"
            >
              <p className="text-muted-foreground text-sm font-medium">
                🏆 Group C — Classes 7 to 9 · High-intensity competitions across
                three tracks
              </p>
              <div>
                <h4 className="section-label mb-3">⚽ Sports</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {groupCSports.map((a) => (
                    <ActivityBadge key={a.name} {...a} />
                  ))}
                </div>
              </div>
              <div>
                <h4 className="section-label mb-3">🧠 Skills</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {groupCSkills.map((a) => (
                    <ActivityBadge key={a.name} {...a} />
                  ))}
                </div>
              </div>
              <div>
                <h4 className="section-label mb-3">🎭 Talent</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {groupCTalent.map((a) => (
                    <ActivityBadge key={a.name} {...a} />
                  ))}
                </div>
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

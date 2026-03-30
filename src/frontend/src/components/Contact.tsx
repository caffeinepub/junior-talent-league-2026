import { Button } from "@/components/ui/button";
import { Instagram, MessageCircle, Phone } from "lucide-react";
import { motion } from "motion/react";

const PHONE = "+91 70132 62019";
const PHONE_CLEAN = "917013262019";
const INSTAGRAM = "infinitumevents_";

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-card">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="section-label mb-3">We're Here for You</p>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-foreground uppercase tracking-tight">
            Get In Touch
          </h2>
          <p className="text-muted-foreground mt-4 text-lg max-w-md mx-auto">
            Have questions about registration, events, or prizes? Reach out —
            we're happy to help!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0 }}
            className="bg-background border border-border rounded-2xl p-6 text-center card-hover"
            data-ocid="contact.card"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center mx-auto mb-4">
              <Phone className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-display font-bold text-lg text-foreground mb-2">
              Call Us
            </h3>
            <a
              href={`tel:${PHONE_CLEAN}`}
              className="text-primary text-sm font-semibold hover:underline"
            >
              {PHONE}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-background border border-border rounded-2xl p-6 text-center card-hover"
            data-ocid="contact.card"
          >
            <div className="w-14 h-14 rounded-2xl bg-green-500/15 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-7 h-7 text-green-400" />
            </div>
            <h3 className="font-display font-bold text-lg text-foreground mb-3">
              WhatsApp
            </h3>
            <Button
              asChild
              className="bg-green-600 hover:bg-green-500 text-white text-sm px-5 rounded-full"
              data-ocid="contact.button"
            >
              <a
                href={`https://wa.me/${PHONE_CLEAN}?text=Hi! I'm interested in JTL 2026`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-background border border-border rounded-2xl p-6 text-center card-hover"
            data-ocid="contact.card"
          >
            <div className="w-14 h-14 rounded-2xl bg-pink-500/15 border border-pink-500/30 flex items-center justify-center mx-auto mb-4">
              <Instagram className="w-7 h-7 text-pink-400" />
            </div>
            <h3 className="font-display font-bold text-lg text-foreground mb-3">
              Instagram
            </h3>
            <Button
              asChild
              variant="outline"
              className="border-pink-500/40 text-pink-400 hover:bg-pink-500/10 text-sm px-5 rounded-full"
              data-ocid="contact.button"
            >
              <a
                href={`https://instagram.com/${INSTAGRAM}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                @{INSTAGRAM}
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Award, BadgeCheck } from 'lucide-react';
import { CERTIFICATIONS, ACHIEVEMENTS } from '../data/portfolioData';

export default function Credentials() {
  return (
    <section id="credentials" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-sky-400">
              Certifications
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Verified Credentials
            </h2>
            <div className="mt-6 space-y-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.08 }}
                  className="glass-card flex items-center gap-4 rounded-2xl p-5 transition"
                >
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                    <BadgeCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-slate-400">
                      {cert.issuer} &bull;{' '}
                      <span className="font-mono text-xs text-sky-300">{cert.category}</span>
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-sky-400">
              Achievements
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Technical &amp; Academic Highlights
            </h2>
            <div className="mt-6 space-y-4">
              {ACHIEVEMENTS.map((ach, idx) => (
                <motion.div
                  key={ach.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.08 }}
                  className="glass-card flex items-center gap-4 rounded-2xl p-5 transition"
                >
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-300">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">{ach.title}</h3>
                    <p className="text-sm text-slate-400">
                      {ach.org} &bull;{' '}
                      <span className="font-mono text-xs text-violet-300">{ach.category}</span>
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-sky-400">Education</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Academic Timeline
          </h2>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: idx * 0.08 }}
              className="glass-card flex flex-col justify-between rounded-2xl p-6 transition"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-300">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-violet-300">{edu.period}</span>
                </div>
                <h3 className="mt-5 font-display text-base font-semibold leading-snug text-white">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-sm text-slate-300">{edu.institution}</p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5" />
                  {edu.location}
                </p>
              </div>
              <div className="mt-5 border-t border-white/10 pt-4">
                <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  {edu.scoreLabel}:{' '}
                </span>
                <span className="font-display text-lg font-bold gradient-text">{edu.score}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

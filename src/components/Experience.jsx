import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-sky-400">
            Professional Experience
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Internships across ASIC verification and embedded systems.
          </h2>
        </motion.div>

        <div className="relative space-y-8 border-l border-white/10 pl-6 md:pl-10">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card relative rounded-3xl p-6 md:p-8 transition"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-8 h-3 w-3 rounded-full border-2 border-[#050508] bg-gradient-to-r from-violet-400 to-sky-400 shadow-glow md:-left-[47px]"
              />

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-violet-300">
                    <Briefcase className="h-3.5 w-3.5" />
                    {exp.company}
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                    {exp.role}
                  </h3>
                </div>
                <div className="flex flex-col items-start gap-1 text-xs text-slate-400 sm:items-end">
                  <span className="inline-flex items-center gap-1.5 font-mono text-sky-300">
                    <Calendar className="h-3.5 w-3.5" />
                    {exp.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {exp.mode}
                  </span>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {exp.highlights.map((h) => (
                  <div
                    key={h.title}
                    className="rounded-2xl border border-white/5 bg-white/[0.03] p-4"
                  >
                    <p className="font-display text-sm font-semibold text-violet-200">{h.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{h.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {exp.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 font-mono text-[11px] text-violet-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

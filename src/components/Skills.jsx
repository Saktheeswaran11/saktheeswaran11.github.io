import { motion } from 'framer-motion';
import { Code2, Layout, Server, Database, Cpu, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICONS = { Code2, Layout, Server, Database, Cpu, Wrench };

export default function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-sky-400">
            Technical Skills
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Capabilities grounded in coursework, internships, and projects.
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-400">
            Every skill listed below reflects my resume directly—without fabricated proficiency
            percentages or unverified tools.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICONS[category.icon] || Cpu;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.05 }}
                className="glass-card rounded-2xl p-6 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-gradient-to-br from-violet-500/15 to-sky-500/10 text-sky-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {category.title}
                  </h3>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-2 rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2 text-sm"
                    >
                      <span className="font-medium text-slate-200">{skill.name}</span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {skill.note}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

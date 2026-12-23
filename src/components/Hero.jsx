import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail, Cpu } from 'lucide-react';
import { PROFILE, HIGHLIGHTS } from '../data/portfolioData';

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [photoError, setPhotoError] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % PROFILE.rotatingInterests.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-grid pt-24 pb-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-0 h-[320px] w-[420px] rounded-full bg-sky-500/12 blur-[120px]"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-12 md:px-8">
        <div className="md:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1.5 font-mono text-xs text-violet-200"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
            B.E. ECE &bull; 2022–2026 &bull; {PROFILE.location}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-6 font-display text-5xl font-bold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span className="gradient-text">{PROFILE.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-4 font-display text-xl font-medium text-slate-200 sm:text-2xl"
          >
            {PROFILE.headline}
          </motion.p>

          <div className="mt-3 flex h-8 items-center gap-2 font-mono text-sm text-sky-300">
            <Cpu className="h-4 w-4 shrink-0 text-violet-400" />
            <AnimatePresence mode="wait">
              <motion.span
                key={PROFILE.rotatingInterests[index]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                {PROFILE.rotatingInterests[index]}
              </motion.span>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-400"
          >
            {PROFILE.objective}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-sky-500 px-6 py-3 text-sm font-medium text-white shadow-glow transition hover:scale-[1.02]"
            >
              View My Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-violet-400/50 hover:bg-white/10 hover:text-white"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.42 }}
            className="mt-8 flex items-center gap-3"
          >
            {[
              { href: PROFILE.linkedin, label: 'LinkedIn', icon: Linkedin },
              { href: PROFILE.github, label: 'GitHub', icon: Github },
              { href: `mailto:${PROFILE.email}`, label: 'Email', icon: Mail },
            ].map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={label === 'Email' ? undefined : '_blank'}
                rel={label === 'Email' ? undefined : 'noreferrer'}
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col items-center md:col-span-5"
        >
          <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-dashed border-violet-400/30"
            />
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-violet-600/30 via-purple-500/15 to-sky-400/25 blur-xl" />
            <div className="relative flex h-52 w-52 flex-col items-center justify-center overflow-hidden rounded-full border-2 border-violet-400/35 bg-[#0B0B14]/90 shadow-glow sm:h-60 sm:w-60">
              {!photoError ? (
                <img
                  src={PROFILE.profilePhoto}
                  alt={PROFILE.name}
                  onError={() => setPhotoError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <>
                  <span className="font-display text-7xl font-bold gradient-text">
                    {PROFILE.initials}
                  </span>
                  <span className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
                    ECE &bull; Embedded
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="mt-8 grid w-full max-w-sm grid-cols-2 gap-3">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="glass-card rounded-2xl p-3.5 text-center transition"
              >
                <p className="font-display text-lg font-bold text-white">{item.value}</p>
                <p className="mt-0.5 text-[11px] text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Compass, Cpu, Target } from 'lucide-react';
import { PROFILE, EDUCATION } from '../data/portfolioData';

const CARDS = [
  {
    icon: GraduationCap,
    title: 'Academic Foundation',
    body: `${EDUCATION[0].degree} at ${EDUCATION[0].institution}, ${EDUCATION[0].location} (${EDUCATION[0].period}) with a ${EDUCATION[0].score} GPA.`,
  },
  {
    icon: Cpu,
    title: 'Technical Focus',
    body: 'Hands-on experience spanning Embedded C, Arduino, ESP32, communication protocols (I2C, SPI, UART, CAN), RTOS, IoT, and SystemVerilog verification.',
  },
  {
    icon: Compass,
    title: 'Career Interests',
    body: 'Building dependable real-time embedded firmware, connected IoT sensing systems, digital verification workflows, and supportive backend services.',
  },
  {
    icon: Target,
    title: 'Career Objective',
    body: PROFILE.objective,
  },
];

export default function About() {
  const [photoError, setPhotoError] = useState(false);
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-sky-400">About Me</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Bridging silicon, firmware, and real-time software.
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="glass-card flex flex-col justify-between rounded-3xl p-7 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-violet-400/30 bg-gradient-to-br from-violet-600/25 to-sky-500/20 font-display text-2xl font-bold gradient-text">
                  {!photoError ? (
                    <img
                      src={PROFILE.profilePhoto}
                      alt={PROFILE.name}
                      onError={() => setPhotoError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    PROFILE.initials
                  )}
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">{PROFILE.name}</h3>
                  <p className="text-sm text-slate-400">{PROFILE.location}</p>
                </div>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-slate-300">
                I&apos;m an Electronics and Communication Engineering undergraduate passionate
                about crafting practical hardware-software systems—from simulating circuits and
                validating sensor protocols to writing verification testbenches in SystemVerilog
                and developing Spring Boot backend modules.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                I bring a problem-solving mindset backed by a 5-Star HackerRank rating in Java,
                150+ DSA problems solved, and two remote engineering internships across ASIC
                verification and embedded systems.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
              {['Embedded Systems', 'IoT', 'RTOS', 'ASIC Verification', 'Java & DSA'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {CARDS.map(({ icon: Icon, title, body }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.06 }}
                className="glass-card rounded-2xl p-6 transition"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

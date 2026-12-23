import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row md:px-8">
        <div>
          <p className="font-display text-base font-semibold text-white">{PROFILE.name}</p>
          <p className="text-xs text-slate-400">{PROFILE.tagline}</p>
        </div>

        <div className="flex items-center gap-3">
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:border-sky-400/50 hover:text-white"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        <p className="text-xs text-slate-500">
          &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

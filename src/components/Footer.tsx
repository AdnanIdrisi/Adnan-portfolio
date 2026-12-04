import { PROFILE } from '../data/profile';

export function Footer() {
  const socials = [
    { label: 'GitHub', href: PROFILE.links.github },
    { label: 'LinkedIn', href: PROFILE.links.linkedin },
    { label: 'LeetCode', href: PROFILE.links.leetcode },
    { label: 'X', href: PROFILE.links.x },
    { label: 'Email', href: `mailto:${PROFILE.email}` },
  ];

  return (
    <footer className="py-10">
      <div className="container-editorial flex flex-col justify-between gap-4 text-sm text-[var(--text-secondary)] sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} {PROFILE.name}
        </p>

        <ul className="flex flex-wrap items-center gap-6">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="link-underline text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

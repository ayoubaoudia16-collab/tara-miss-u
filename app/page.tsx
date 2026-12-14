
import Image from "next/image";

const socialLinks = [
  {
    name: "Instagram",
    username: "@teraamissu.dz",
    href: "https://www.instagram.com/teraamissu.dz/",
    label: "Follow our creations",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    username: "@dolceyus",
    href: "https://www.tiktok.com/@dolceyus",
    label: "Discover our videos",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M19.6 7.1a6.7 6.7 0 0 1-4.1-1.4v8.1a6.2 6.2 0 1 1-5.4-6.1v3.3a2.9 2.9 0 1 0 2.1 2.8V2h3.3a6.7 6.7 0 0 0 4.1 4.1v1Z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    username: "Contact us",
    href: "https://wa.me/213558355665",
    label: "Let's talk sweetness",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.7a8.5 8.5 0 1 1 16.1-4.1Z" />
        <path d="M8.5 8.5c.3-.6.6-.6 1-.6h.4c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.2-.7 1.6-.5.4-1.1.6-1.8.5-1-.1-2.3-.7-3.8-2-1.2-1.1-2-2.5-2.2-3.5-.2-.9.1-1.9.4-2.4Z" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen flex items-center justify-center px-5 py-12 sm:py-20">
      <div className="ambient-light ambient-one" />
      <div className="ambient-light ambient-two" />

      <div className="site-shell">
        <section className="brand-panel">
          <div className="brand-content flex flex-col items-center text-center">

            <div className="mt-4 flex flex-col items-center">
              <Image
                src="/logo.png"
                alt="Tara Miss U — Dolce Yus Tiramisu"
                width={220}
                height={220}
                priority
                className="h-44 w-44 object-contain"
              />
            </div>

            <div className="w-full mt-12">
              <p className="text-[10px] tracking-[0.35em] uppercase text-[var(--muted-brown)] mb-6">
                Find us here
              </p>

              <div className="space-y-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-card group"
                  >
                    <div className="flex items-center gap-4 text-left">
                      <span className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--warm-cream)] text-[var(--chocolate)] shadow-inner">
                        {social.icon}
                      </span>

                      <div>
                        <p className="text-sm font-medium text-[var(--chocolate)]">
                          {social.name}
                        </p>
                        <p className="text-xs text-[var(--muted-brown)] mt-1">
                          {social.username}
                        </p>
                      </div>
                    </div>

                    <span className="text-lg text-[var(--muted-brown)] transition-transform duration-300 group-hover:translate-x-1">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-16 flex flex-col items-center gap-3">
              <span className="brand-divider" />

              <p className="text-[9px] tracking-[0.4em] text-[var(--muted-brown)]">
                MADE WITH LOVE
              </p>

              <p className="font-serif italic text-sm text-[var(--chocolate)]">
                A little sweetness goes a long way.
              </p>
            </div>

          </div>
        </section>
      </div>
    </main>
  );
}

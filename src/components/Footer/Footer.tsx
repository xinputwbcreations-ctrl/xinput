import { Github, Linkedin, Instagram } from "lucide-react";
import Logo from "../Navbar/Logo";
import { NAV } from "../../lib/content";
import { SITE } from "../../lib/config";

export default function Footer() {
  const socials = [
    { href: SITE.socials.github, label: "GitHub", Icon: Github },
    { href: SITE.socials.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: SITE.socials.instagram, label: "Instagram", Icon: Instagram },
  ].filter((s) => s.href);

  return (
    <footer className="overflow-hidden border-t border-white/10 pt-16">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-white/50">Web development studio for businesses, startups and individuals.</p>
        </div>
        <ul className="space-y-3 text-sm">
          {NAV.map((n) => <li key={n.id}><a href={`#${n.id}`} className="text-white/60 transition-colors hover:text-white">{n.label}</a></li>)}
        </ul>
        <div className="space-y-3 text-sm text-white/60">
          {SITE.email && <p><a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a></p>}
          {SITE.whatsapp && <p><a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a></p>}
          {socials.length > 0 && (
            <div className="flex gap-4 pt-2">
              {socials.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="text-white/60 transition-colors hover:text-cyan-300"><Icon className="size-5" /></a>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="outline-text mt-16 select-none text-center font-display text-[24vw] font-extrabold leading-[0.8]" aria-hidden="true">XINPUT</div>
      <p className="py-6 text-center text-xs text-white/40">© {new Date().getFullYear()} Xinput. All rights reserved.</p>
    </footer>
  );
}

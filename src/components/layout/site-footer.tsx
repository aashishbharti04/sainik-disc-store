import Link from "next/link";
import { Mail } from "lucide-react";
import { mainNav, siteConfig } from "@/config/site";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "@/components/icons";
import { Container } from "./container";
import { Logo } from "./logo";

const socials = [
  { label: "GitHub", href: siteConfig.social.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: siteConfig.social.linkedin, Icon: LinkedInIcon },
  { label: "YouTube", href: siteConfig.social.youtube, Icon: YouTubeIcon },
  {
    label: "Instagram",
    href: siteConfig.social.instagram,
    Icon: InstagramIcon,
  },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-border bg-card/30 mt-auto border-t">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="max-w-sm space-y-3">
          <Logo />
          <p className="text-muted-foreground text-sm">
            {siteConfig.description}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-2">
          <h2 className="text-sm font-semibold">Explore</h2>
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold">Contact</h2>
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-muted-foreground hover:text-foreground flex items-center gap-2 text-sm transition-colors"
          >
            <Mail className="size-4" aria-hidden="true" />
            {siteConfig.email}
          </a>
          <ul className="mt-1 flex items-center gap-2">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  className="border-border text-muted-foreground hover:bg-secondary hover:text-foreground flex size-9 items-center justify-center rounded-lg border transition-colors"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-border border-t">
        <Container className="text-muted-foreground flex flex-col items-center justify-between gap-3 py-5 text-center text-sm sm:flex-row sm:text-left">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            Open source — free for educational, learning, and community
            contributions.
          </p>
        </Container>
      </div>
    </footer>
  );
}

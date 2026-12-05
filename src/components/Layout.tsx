import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { FloatingAssistant } from "@/components/FloatingAssistant";
import { PrimaryNav } from "@/components/PrimaryNav";
import { navigation, siteConfig, socialLinks } from "@/config/site";

interface LayoutProps {
  children: ReactNode;
  roleLine?: string;
  /** Show the floating Role Fit Check button. Set it to false on pages where the button covers long text. */
  showAssistant?: boolean;
}

export function Layout({ children, roleLine, showAssistant = false }: LayoutProps) {
  return (
    <div className="app-shell">
      <header className={roleLine ? "site-header site-header-with-role" : "site-header"}>
        <div className="container header-inner">
          <Link href="/" className="brand" aria-label={`${siteConfig.name}, home`}>
            <Image src={siteConfig.logoPath} alt="" width={34} height={34} />
            <span className="brand-copy">
              <span>{siteConfig.name}</span>
              {roleLine ? <span className="header-role" aria-hidden="true">{roleLine}</span> : null}
            </span>
          </Link>
          <PrimaryNav items={navigation} />
        </div>
      </header>

      <main>{children}</main>
      {showAssistant ? <FloatingAssistant /> : null}

      <footer className="site-footer">
        <div className="container footer-grid">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
          <div className="social-row" aria-label="Social links">
            {socialLinks.map((item) => (
              <a key={item.href} href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

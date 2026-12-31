import { HomeLayout } from "fumadocs-ui/layouts/home";
import { baseOptions } from "@/lib/layout.shared";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <HomeLayout {...baseOptions()}>
      {children}
      {/* Footer */}
      <footer className="w-full px-6 pt-10 pb-6">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-3 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-4">
          <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:contents">
            <FooterLink href="https://rafiwirana.xyz/">About Me</FooterLink>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:col-start-3 sm:justify-end">
              <FooterLink href="https://linkedin.com/in/ahmadrafiwirana">
                LinkedIn
              </FooterLink>
              <FooterLink href="https://github.com/ahmadrafidev/handbook">
                GitHub
              </FooterLink>
            </div>
          </nav>
          <p className="flex items-center gap-1 text-sm text-fd-foreground sm:col-start-2 sm:row-start-1 sm:justify-center">
            built by{" "}
            <a
              href="https://x.com/rafiiwirana"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium underline decoration-fd-muted-foreground/30 underline-offset-4 transition-colors hover:text-fd-foreground hover:decoration-fd-foreground/50"
            >
              Rafi
            </a>
          </p>
        </div>
      </footer>
    </HomeLayout>
  );
}

function FooterLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center text-sm text-fd-muted-foreground transition-colors hover:text-fd-foreground"
    >
      {children}
    </a>
  );
}

import { HomeLayout } from "fumadocs-ui/layouts/home";
import { ExternalLink } from "lucide-react";
import { baseOptions } from "@/lib/layout.shared";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <HomeLayout {...baseOptions()}>
      {children}
      {/* Footer */}
      <footer className="w-full px-6 py-6">
        <div className="mx-auto grid w-full max-w-4xl grid-cols-[1fr_auto] items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
          <div className="flex flex-wrap items-center gap-4">
            <FooterLink href="https://rafiwirana.xyz/">About Me</FooterLink>
            <FooterLink href="https://linkedin.com/in/ahmadrafiwirana">
              LinkedIn
            </FooterLink>
          </div>
          <p className="order-last col-span-2 flex items-center justify-center gap-1 text-sm text-fd-foreground sm:order-none sm:col-span-1">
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
          <div className="flex justify-end">
            <FooterLink href="https://github.com/ahmadrafidev">
              GitHub
            </FooterLink>
          </div>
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
      className="inline-flex items-center gap-1.5 text-sm text-fd-muted-foreground transition-colors hover:text-fd-foreground"
    >
      {children}
      <ExternalLink className="size-3" aria-hidden="true" />
    </a>
  );
}

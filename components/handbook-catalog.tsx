import { ExternalLink } from "lucide-react";
import Link from "next/link";
import type { CatalogPage, CatalogSection } from "@/lib/catalog";

const cardClassName =
  "rounded-lg border border-fd-border bg-fd-card transition-colors hover:bg-fd-accent";

const aiSkillCollections = [
  {
    title: "AI Skills for UI",
    url: "https://aiforui.dev/skills",
    source: "aiforui.dev",
    description:
      "Emil Kowalski's agent skills for designing, animating, and reviewing interfaces.",
  },
  {
    title: "Interfaces Skills",
    url: "https://interfaces.dev/skills",
    source: "interfaces.dev",
    description:
      "Jakub Krehel's agent skills for building, reviewing, and polishing interfaces.",
  },
];

export function StartHereNotes({ notes }: { notes: CatalogPage[] }) {
  if (notes.length === 0) return null;

  return (
    <section className="space-y-3">
      <h2 className="text-sm font-medium text-fd-muted-foreground">
        Start here
      </h2>
      <div className="grid gap-3 sm:grid-cols-3">
        {notes.map((note) => (
          <Link
            key={note.url}
            href={note.url}
            className={`${cardClassName} p-4`}
          >
            <h3 className="font-medium">{note.title}</h3>
            {note.description ? (
              <p className="mt-1 text-sm text-fd-muted-foreground">
                {note.description}
              </p>
            ) : null}
          </Link>
        ))}
      </div>
    </section>
  );
}

export function NotesSectionMap({ sections }: { sections: CatalogSection[] }) {
  if (sections.length === 0) return null;

  return (
    <section className="space-y-3">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-sm font-medium text-fd-muted-foreground">Notes</h2>
        <Link
          href="/docs"
          className="text-sm text-fd-muted-foreground transition-colors hover:text-fd-foreground"
        >
          Introduction
        </Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {sections.map((section) => (
          <article key={section.href} className={`${cardClassName} p-4`}>
            <Link href={section.href} className="flex items-center gap-2">
              {section.icon ? (
                <span className="text-fd-muted-foreground [&_svg]:size-4">
                  {section.icon}
                </span>
              ) : null}
              <h3 className="font-medium">{section.title}</h3>
            </Link>
            <ul className="mt-3 space-y-1.5">
              {section.pages.map((page) => (
                <li key={page.url}>
                  <Link
                    href={page.url}
                    className="text-sm text-fd-muted-foreground transition-colors hover:text-fd-foreground"
                  >
                    {page.title}
                  </Link>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ToolsCategoryStrip({
  categories,
}: {
  categories: CatalogPage[];
}) {
  if (categories.length === 0) return null;

  return (
    <section className="space-y-3">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-sm font-medium text-fd-muted-foreground">Tools</h2>
        <Link
          href="/tools"
          className="text-sm text-fd-muted-foreground transition-colors hover:text-fd-foreground"
        >
          All tools
        </Link>
      </div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.url}
            href={category.url}
            className={`${cardClassName} px-3 py-2.5`}
          >
            <h3 className="text-sm font-medium">{category.title}</h3>
            {category.description ? (
              <p className="mt-0.5 line-clamp-2 text-xs text-fd-muted-foreground">
                {category.description}
              </p>
            ) : null}
          </Link>
        ))}
      </div>
    </section>
  );
}

/** Home page section listing external AI skill collections. */
export function AiSkillsSection() {
  return (
    <section className="space-y-3">
      <h2 className="text-sm font-medium text-fd-muted-foreground">
        AI Skills
      </h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {aiSkillCollections.map((collection) => (
          <a
            key={collection.url}
            href={collection.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${cardClassName} p-4`}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-medium">{collection.title}</h3>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-sm text-fd-muted-foreground">
                {collection.source}
                <ExternalLink className="size-3" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-1 text-sm text-fd-muted-foreground">
              {collection.description}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}

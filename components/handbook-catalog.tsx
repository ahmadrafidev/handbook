import { ExternalLink } from "lucide-react";
import Link from "next/link";
import type { CatalogPage } from "@/lib/catalog";

const sectionLinkClassName =
  "text-sm text-fd-muted-foreground transition-colors hover:text-fd-foreground";

const catalogRowClassName =
  "group -mx-3 block rounded-lg p-3 transition-colors duration-200 hover:bg-zinc-200 dark:hover:bg-zinc-900";

const catalogTitleClassName =
  "font-medium transition-colors duration-200 group-hover:text-zinc-700 dark:group-hover:text-zinc-300";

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

function CatalogLinkList({ pages }: { pages: CatalogPage[] }) {
  return (
    <ul className="space-y-1">
      {pages.map((page) => (
        <li key={page.url}>
          <Link href={page.url} className={catalogRowClassName}>
            <h3 className={catalogTitleClassName}>{page.title}</h3>
            {page.description ? (
              <p className="mt-0.5 text-sm text-fd-muted-foreground">
                {page.description}
              </p>
            ) : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function StartHereNotes({ notes }: { notes: CatalogPage[] }) {
  if (notes.length === 0) return null;

  return (
    <section className="space-y-3">
      <h2 className="text-sm font-medium text-fd-muted-foreground">
        Start here
      </h2>
      <CatalogLinkList pages={notes} />
    </section>
  );
}

export function NotesSectionMap({ notes }: { notes: CatalogPage[] }) {
  if (notes.length === 0) return null;

  return (
    <section className="space-y-3">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-sm font-medium text-fd-muted-foreground">Notes</h2>
        <Link href="/docs" className={sectionLinkClassName}>
          Find out more
        </Link>
      </div>
      <CatalogLinkList pages={notes} />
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
        <Link href="/tools" className={sectionLinkClassName}>
          Find out more
        </Link>
      </div>
      <CatalogLinkList pages={categories} />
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
      <ul className="space-y-1">
        {aiSkillCollections.map((collection) => (
          <li key={collection.url}>
            <a
              href={collection.url}
              target="_blank"
              rel="noopener noreferrer"
              className={catalogRowClassName}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className={catalogTitleClassName}>{collection.title}</h3>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-sm text-fd-muted-foreground">
                  {collection.source}
                  <ExternalLink className="size-3" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-0.5 text-sm text-fd-muted-foreground">
                {collection.description}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

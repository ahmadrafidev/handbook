import { source, toolsSource } from "@/lib/source";

export type CatalogPage = {
  title: string;
  url: string;
  description?: string;
};

const START_HERE_SLUGS = [
  ["frontend-development", "design-engineering"],
  ["frontend-development", "web-performance"],
  ["development-practices", "pull-request"],
] as const;

const REPRESENTATIVE_NOTE_SLUGS = [
  ["development-practices", "code-review"],
  ["architecture-systems", "software-architecture"],
  ["frontend-development", "design-system"],
  ["backend-infrastructure", "api"],
] as const;

const REPRESENTATIVE_TOOL_SLUGS = [
  ["development-coding"],
  ["design"],
  ["terminal-cli"],
  ["devops-infrastructure"],
] as const;

function getNotesBySlugs(
  slugGroups: ReadonlyArray<readonly string[]>,
): CatalogPage[] {
  return slugGroups.flatMap((slugs) => {
    const page = source.getPage([...slugs]);
    if (!page) return [];

    return [
      {
        title: page.data.title,
        url: page.url,
        description: page.data.description,
      },
    ];
  });
}

export function getStartHereNotes(): CatalogPage[] {
  return getNotesBySlugs(START_HERE_SLUGS);
}

export function getRepresentativeNotes(): CatalogPage[] {
  return getNotesBySlugs(REPRESENTATIVE_NOTE_SLUGS);
}

export function getRepresentativeTools(): CatalogPage[] {
  return REPRESENTATIVE_TOOL_SLUGS.flatMap((slugs) => {
    const page = toolsSource.getPage([...slugs]);
    if (!page) return [];

    return [
      {
        title: page.data.title,
        url: page.url,
        description: page.data.description,
      },
    ];
  });
}

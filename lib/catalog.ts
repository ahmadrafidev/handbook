import type { Folder, Item, Node } from "fumadocs-core/page-tree";
import type { ReactNode } from "react";
import { source, toolsSource } from "@/lib/source";

export type CatalogPage = {
  title: string;
  url: string;
  description?: string;
};

export type CatalogSection = {
  title: string;
  href: string;
  icon?: ReactNode;
  pages: CatalogPage[];
};

const START_HERE_SLUGS = [
  ["frontend-development", "design-engineering"],
  ["frontend-development", "web-performance"],
  ["development-practices", "pull-request"],
] as const;

function asText(value: ReactNode): string | undefined {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  return undefined;
}

function isFolder(node: Node): node is Folder {
  return node.type === "folder";
}

function isPage(node: Node): node is Item {
  return node.type === "page";
}

function toCatalogPage(item: Item): CatalogPage | undefined {
  const title = asText(item.name);
  if (!title) return undefined;

  return {
    title,
    url: item.url,
    description: asText(item.description),
  };
}

function getFolderPages(folder: Folder): CatalogPage[] {
  const pages: CatalogPage[] = [];

  if (folder.index) {
    const indexPage = toCatalogPage(folder.index);
    if (indexPage) pages.push(indexPage);
  }

  for (const child of folder.children) {
    if (!isPage(child)) continue;
    if (folder.index && child.url === folder.index.url) continue;

    const page = toCatalogPage(child);
    if (page) pages.push(page);
  }

  return pages;
}

export function getNotesSections(): CatalogSection[] {
  return source.pageTree.children.flatMap((node) => {
    if (!isFolder(node)) return [];

    const title = asText(node.name);
    const pages = getFolderPages(node);
    const href = pages[0]?.url;
    if (!title || !href) return [];

    return [
      {
        title,
        href,
        icon: node.icon,
        pages,
      },
    ];
  });
}

export function getToolsCategories(): CatalogPage[] {
  return toolsSource.pageTree.children.flatMap((node) => {
    if (!isPage(node) || node.url === "/tools") return [];

    const page = toCatalogPage(node);
    return page ? [page] : [];
  });
}

export function getStartHereNotes(): CatalogPage[] {
  return START_HERE_SLUGS.flatMap((slugs) => {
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

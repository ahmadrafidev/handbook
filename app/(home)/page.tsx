import type { Metadata } from "next";
import Image from "next/image";
import {
  AiSkillsSection,
  NotesSectionMap,
  StartHereNotes,
  ToolsCategoryStrip,
} from "@/components/handbook-catalog";
import {
  getRepresentativeNotes,
  getRepresentativeTools,
  getStartHereNotes,
} from "@/lib/catalog";

export const metadata: Metadata = {
  title: "devbook",
  description: "An opinionated developer's handbook.",
};

export default function HomePage() {
  const startHereNotes = getStartHereNotes();
  const representativeNotes = getRepresentativeNotes();
  const representativeTools = getRepresentativeTools();

  return (
    <main className="flex flex-1 flex-col px-6 pt-12 pb-24 md:pt-16 md:pb-32">
      <div className="mx-auto w-full max-w-4xl space-y-4">
        <div className="flex justify-center">
          <div className="animate-spin-slow rounded-full border border-neutral-200 bg-neutral-100 p-2 dark:border-neutral-700 dark:bg-neutral-800">
            <Image
              src="/images/logo.png"
              alt="devbook logo"
              width={48}
              height={48}
              priority
              className="rounded-full dark:invert"
            />
          </div>
        </div>

        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
            an opinionated handbook for software engineers
          </h1>
          <p className="text-fd-muted-foreground">
            a highly curated collection of software engineering notes,
            principles, and practices.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-10 w-full max-w-2xl pt-10 md:mt-12 md:pt-12">
        <div className="space-y-10">
          <StartHereNotes notes={startHereNotes} />
          <NotesSectionMap notes={representativeNotes} />
          <ToolsCategoryStrip categories={representativeTools} />
          <AiSkillsSection />
        </div>
      </div>
    </main>
  );
}

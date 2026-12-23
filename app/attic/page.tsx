import type { Metadata } from "next";
import { AtticClient } from "@/components/attic/AtticClient";
import { getAllAtticTags, getAtticNotes } from "@/lib/content";

export const metadata: Metadata = {
  title: "The Attic",
  description: "Tag-filterable scratch notes, teardowns, and applied AI field logs.",
};

export default function AtticPage() {
  const notes = getAtticNotes();
  const tags = getAllAtticTags();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <AtticClient notes={notes} tags={tags} />
    </div>
  );
}

import type { Metadata } from "next";
import { workPage } from "@/content";
import { PageHead } from "@/components/ui";
import { WorkFilter } from "@/components/pages/WorkFilter";

export const metadata: Metadata = { title: "Work · Nicko Balmes" };

export default function WorkPage() {
  return (
    <>
      <PageHead title={workPage.title} intro={workPage.intro} />
      <WorkFilter />
    </>
  );
}

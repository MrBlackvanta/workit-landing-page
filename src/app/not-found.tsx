import SectionCurve from "@/components/section-curve";
import { SITE_NAME } from "@/data";
import type { Metadata } from "next";
import Link from "next/link";

const description = `There’s no data at this address. Head back to the home page to see what ${SITE_NAME} can do with yours.`;

export const metadata: Metadata = {
  title: `${SITE_NAME} | Page not found`,
  description,
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main className="relative flex grow flex-col justify-center bg-dark-purple v-on-dark md:v-hero-backdrop">
      <div className="v-container flex flex-col items-center pt-14 pb-24 text-center lg:pb-36">
        <h1 className="text-display-sm md:text-display-md lg:text-display">
          Page not found
        </h1>
        <p className="mt-6 max-w-md text-balance">{description}</p>
        <Link href="/" className="mt-10 v-button">
          Back to the home page
        </Link>
      </div>
      <SectionCurve className="absolute -bottom-px h-6 w-full text-white md:h-14 lg:h-18" />
    </main>
  );
}

import SectionCurve from "@/components/section-curve";
import { FEATURES, SITE_NAME } from "@/data";

export default function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="bg-very-light-grey"
    >
      <h2 id="features-title" className="sr-only">
        Why {SITE_NAME}
      </h2>
      <div className="v-container py-16 md:pt-14 md:pb-11 lg:pt-22 lg:pb-36">
        <ol className="mx-auto grid max-w-md gap-8 md:max-w-170 lg:max-w-none lg:grid-cols-3">
          {FEATURES.map(({ title, description }, index) => (
            <li
              key={title}
              className="flex flex-col items-center gap-6 text-center md:flex-row md:gap-14 md:text-left lg:flex-col lg:text-center"
            >
              <span
                aria-hidden="true"
                className="grid size-12 shrink-0 place-items-center rounded-full border border-greyish-purple font-display text-number-sm lg:size-14 lg:text-number"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-title-sm md:text-title-md lg:text-title">
                  {title}
                </h3>
                <p className="mt-4 md:mt-7">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <SectionCurve className="h-6 w-full text-white md:h-18" />
    </section>
  );
}

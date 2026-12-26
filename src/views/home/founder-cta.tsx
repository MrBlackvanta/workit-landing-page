import founder2x from "@/assets/images/founder-2x.webp";
import founder from "@/assets/images/founder.webp";
import { SITE_NAME } from "@/data";

export default function FounderCta() {
  return (
    <section id="apply" aria-labelledby="apply-title" className="pt-28">
      <div className="v-container">
        <div className="mx-auto max-w-md md:grid md:max-w-170 md:items-start md:*:col-start-1 md:*:row-start-1 lg:max-w-none">
          <img
            loading="lazy"
            src={founder.src}
            srcSet={`${founder.src} ${founder.width}w, ${founder2x.src} ${founder2x.width}w`}
            sizes="(min-width: 64rem) 477px, 280px"
            width={founder.width}
            height={founder.height}
            alt={`Louis Graham, the founder of ${SITE_NAME}`}
            className="mx-auto w-70 md:mx-0 lg:w-119.25"
          />
          <div className="relative isolate -mt-12 flex flex-col items-center gap-8 bg-dark-purple p-8 text-center v-on-dark md:mt-42 md:ml-44 md:items-start md:p-12 md:text-left lg:ml-97.5 lg:p-16">
            <div className="pointer-events-none absolute right-11 -bottom-20 -z-10 h-53 w-55.25 bg-[url(/pattern-cta.svg)] md:right-3.5 md:-bottom-28 lg:right-auto lg:-bottom-16 lg:left-[55%]" />
            <h2
              id="apply-title"
              className="text-heading-sm text-balance md:text-heading-md lg:text-heading"
            >
              Be the first to test
            </h2>
            <p>
              Hi, I&rsquo;m Louis Graham, the founder of the company. Book a
              demo call with me to become a beta tester for our app and
              kickstart your company. Apply for access below and I&rsquo;ll be
              in touch to schedule a call.
            </p>
            <a href="mailto:louis@example.com" className="v-button">
              Apply for access
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

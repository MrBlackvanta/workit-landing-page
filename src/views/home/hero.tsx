import hero2x from "@/assets/images/hero-2x.webp";
import hero from "@/assets/images/hero.webp";
import SectionCurve from "@/components/section-curve";
import { SITE_NAME } from "@/data";

export default function Hero() {
  return (
    <section className="relative isolate bg-very-light-grey v-on-dark">
      <div className="absolute inset-x-0 top-0 bottom-20 -z-10 v-hero-backdrop md:bottom-34 lg:bottom-40">
        <SectionCurve className="absolute -bottom-px h-6 w-full text-very-light-grey md:h-14 lg:h-18" />
      </div>
      <div className="v-container flex flex-col items-center pt-14">
        <h1 className="max-w-[7em] text-center text-display-sm md:text-display-md lg:text-display">
          Data{" "}
          <span className="underline decoration-neon-green decoration-3 underline-offset-[0.14em]">
            tailored
          </span>{" "}
          to your needs.
        </h1>
        <a href="#features" className="mt-10 v-button">
          Learn more
        </a>
        <img
          src={hero.src}
          srcSet={`${hero.src} ${hero.width}w, ${hero2x.src} ${hero2x.width}w`}
          sizes="(min-width: 64rem) 767px, (min-width: 48rem) 516px, 320px"
          width={hero.width}
          height={hero.height}
          alt={`The ${SITE_NAME} app on a phone, charting product data`}
          fetchPriority="high"
          className="mt-16 w-80 md:mt-10 md:w-129 lg:mt-22 lg:w-191.75"
        />
      </div>
    </section>
  );
}

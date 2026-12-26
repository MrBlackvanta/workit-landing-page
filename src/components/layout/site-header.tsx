import { Logo } from "@/components/icons";
import { SITE_NAME } from "@/data";
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="relative z-10 bg-dark-purple v-on-dark">
      <div className="v-container flex items-center justify-between pt-8 lg:pt-14">
        <Link href="/" aria-label={`${SITE_NAME} home`}>
          <Logo />
        </Link>
        <a
          href="/#apply"
          className="border-b-3 border-neon-green text-button v-hover-fade hover:text-neon-green"
        >
          Apply for access
        </a>
      </div>
    </header>
  );
}

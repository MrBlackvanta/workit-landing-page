import {
  FacebookIcon,
  InstagramIcon,
  Logo,
  TwitterIcon,
} from "@/components/icons";
import Signature from "./signature";

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://www.facebook.com/", Icon: FacebookIcon },
  { label: "Twitter", href: "https://twitter.com/", Icon: TwitterIcon },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    Icon: InstagramIcon,
  },
];

export default function SiteFooter() {
  return (
    <footer className="relative flex flex-col items-center gap-14 py-20 lg:py-28">
      <Logo />
      <ul className="-m-3.5 flex">
        {SOCIAL_LINKS.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="grid size-12 place-items-center text-greyish-purple v-hover-fade hover:text-dark-purple"
            >
              <Icon />
            </a>
          </li>
        ))}
      </ul>
      <Signature />
    </footer>
  );
}

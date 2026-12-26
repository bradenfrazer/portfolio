import type { ElementType } from "react";
import { DocumentTextIcon } from "@heroicons/react/20/solid";
import { Section } from "./Section";
import { Button } from "./ui/Button";
import DribbbleLogo from "./../assets/dribbble.svg?react";
import GitHubLogo from "./../assets/github.svg?react";
import LinkedInLogo from "./../assets/linkedin.svg?react";

const links: {
  label: string;
  href: string;
  icon: ElementType;
  className: string;
}[] = [
  {
    label: "Resume",
    href: "https://resume.bradenfrazer.com/",
    icon: DocumentTextIcon,
    className: "sm:pb-[calc(var(--skew-padding)/1)]",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/bradenfrazer",
    icon: LinkedInLogo,
    className: "sm:pb-[calc(var(--skew-padding)/3)]",
  },
  {
    label: "GitHub",
    href: "https://github.com/bradenfrazer/",
    icon: GitHubLogo,
    className: "sm:pt-[calc(var(--skew-padding)/3)]",
  },
  {
    label: "Dribbble",
    href: "https://dribbble.com/braden-frazer",
    icon: DribbbleLogo,
    className: "sm:pt-[calc(var(--skew-padding)/1)]",
  },
];

export const Links = () => {
  return (
    <Section variant="mid" slant className="z-10 -mt-[var(--skew-padding)]">
      <ul className="not-prose mx-auto flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-8 md:gap-16">
        {links.map(({ label, href, icon: Icon, className }) => (
          <li key={label} className={className}>
            <Button href={href} variant="secondary" openExternal>
              <span aria-hidden="true">
                <Icon className="w-4" />
              </span>
              <span>{label}</span>
            </Button>
          </li>
        ))}
      </ul>
    </Section>
  );
};

import { Section } from "./Section";

export const Footer = () => {
  const currYear = new Date().getFullYear();
  return (
    <Section as="footer">
      <p className="m-0! text-xs sm:text-sm md:text-base">
        © 2016-{currYear} Braden Frazer. All rights reserved.
      </p>
    </Section>
  );
};

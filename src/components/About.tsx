import { Section } from "./Section";
import photo from "../assets/about.jpg";
import photo360Avif from "../assets/about-360.avif";
import photo640Avif from "../assets/about-640.avif";
import photo360Webp from "../assets/about-360.webp";
import photo640Webp from "../assets/about-640.webp";
import { Picture } from "./ui/Picture";

export const About = () => {
  return (
    <Section
      title="About"
      variant="mid"
      slant
      className="z-10 mt-[var(--skew-padding)] -mb-[var(--skew-padding)]"
    >
      <div className="md:order-2">
        <Picture
          className="mx-auto w-48 max-w-xs rounded-full border-4 border-gray-950 shadow md:w-auto"
          src={photo}
          avifSrcSet={`${photo360Avif} 360w, ${photo640Avif} 640w`}
          webpSrcSet={`${photo360Webp} 360w, ${photo640Webp} 640w`}
          sizes="(min-width: 768px) 320px, 192px"
          alt="Braden Frazer smiling outdoors"
          width={640}
          height={640}
        />
      </div>
      <div className="pb-[var(--skew-padding)]">
        <p>
          My name is Braden Frazer, and I'm a frontend UX-focused developer
          currently residing in the Dallas, TX area. I have a passion for all
          kinds of tech, and a particular focus in user experience design,
          creating modern user interfaces for websites and applications, while
          also practicing empathy from the user perspective to form an
          experience that is fun and not frustrating. Currently, I am working as
          a Design Engineer at{" "}
          <a
            href="https://www.onesignal.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            OneSignal
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          , working to develop the{" "}
          <a
            href="https://onesignal.supernova-docs.io/"
            target="_blank"
            rel="noopener noreferrer"
          >
            internal Beam design system
            <span className="sr-only"> (opens in a new tab)</span>
          </a>{" "}
          and help build the UX and UI of our messaging platform used by 2
          million app developers. If you have any questions or interest in my
          work, don't hesitate to contact me through the form below!
        </p>
      </div>
    </Section>
  );
};

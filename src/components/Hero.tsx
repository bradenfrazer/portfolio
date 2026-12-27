import headshot from "../assets/hero.png";
import headshot420Avif from "../assets/hero-420.avif";
import headshot840Avif from "../assets/hero-840.avif";
import headshot420Webp from "../assets/hero-420.webp";
import headshot840Webp from "../assets/hero-840.webp";
import { Section } from "./Section";
import { Button } from "./ui/Button";
import { Picture } from "./ui/Picture";

const heroImageProps = {
  src: headshot,
  avifSrcSet: `${headshot420Avif} 420w, ${headshot840Avif} 840w`,
  webpSrcSet: `${headshot420Webp} 420w, ${headshot840Webp} 840w`,
  sizes: "(min-width: 768px) 512px, (min-width: 640px) 320px, 50vw",
  width: 840,
  height: 1024,
  loading: "eager" as const,
};

export const Hero = () => {
  return (
    <Section variant="hybrid" className="z-[1] pb-0 pt-20 md:pb-0 md:pt-32">
      <div className="w-full pt-5 md:pb-[var(--skew-padding)] md:pt-0">
        <h1 className="mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
          Hi, I'm{" "}
          <span className="underline decoration-gray-400 decoration-4 underline-offset-8 lg:decoration-8">
            Braden
          </span>
          .
        </h1>
        <p className="text-base sm:text-xl">I help design meet code.</p>
        <Button href="#work">View My Work</Button>
      </div>
      <div className="flex w-full justify-end">
        <div className="not-prose relative -mt-32 w-1/2 max-w-xs sm:w-auto md:top-2 md:m-0 md:max-w-lg md:hover:animate-wobble">
          <Picture
            {...heroImageProps}
            alt="Braden Frazer"
            fetchPriority="high"
          />
          <Picture
            {...heroImageProps}
            alt=""
            aria-hidden="true"
            className="absolute top-0 z-[-1] ml-3 mt-6 opacity-70 brightness-0"
          />
          <Picture
            {...heroImageProps}
            alt=""
            aria-hidden="true"
            className="absolute top-0 z-[-1] -ml-2 opacity-70 brightness-0"
          />
        </div>
      </div>
    </Section>
  );
};

import { Section } from "./Section";
import { projects } from "../data/projects";
import { Project } from "./Project";

export const Work = () => {
  return (
    <Section title="Work" className="z-10">
      <div className="flex flex-col gap-8">
        {projects.map((project, index) => (
          <Project
            key={project.title}
            project={project}
            layout={index % 2 ? "image/content" : "content/image"}
          />
        ))}
      </div>
    </Section>
  );
};

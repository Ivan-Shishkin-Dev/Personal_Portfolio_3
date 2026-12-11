import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import SectionEntry from "@/components/SectionEntry";
import SectionLayout from "@/components/SectionLayout";
import { sectionIcon } from "@/content/sections";
import { projects, projectId, type Project } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "AI Safety resources, research, software tools, and personal projects by Ivan Shishkin.",
  icons: sectionIcon("projects"),
};

function ProjectMedia({ title, video, shots }: Project) {
  if (video) {
    return (
      <details>
        <summary>Watch the {title} demo</summary>
        <video
          className="project-video"
          controls
          playsInline
          preload="none"
          poster={video.poster}
          aria-label={`${title} demo video`}
        >
          <source src={video.src} type="video/mp4" />
          <a href={video.src}>Download the demo video</a>
        </video>
      </details>
    );
  }

  if (!shots?.length) return null;
  const paired = shots.length > 1;
  return (
    <details>
      <summary aria-label={`View ${title} ${paired ? "screenshots" : "screenshot"}`}>
        {paired ? "View screenshots" : "View screenshot"}
      </summary>
      <div className={paired ? "project-shots is-pair" : "project-shots"}>
        {shots.map((shot) => (
          <Image
            key={shot.src}
            className="project-shot"
            src={shot.src}
            width={shot.width}
            height={shot.height}
            alt={shot.alt}
            sizes={paired ? "(max-width: 560px) 45vw, 240px" : "(max-width: 1024px) 100vw, 880px"}
          />
        ))}
      </div>
    </details>
  );
}

export default function ProjectsPage() {
  return (
    <SectionLayout slug="projects">
      {projects.map((project, i) => (
        <Fragment key={projectId(project)}>
          {projects[i - 1]?.group !== project.group && (
            <h2 className="group-label">{project.group}</h2>
          )}
          <SectionEntry
            id={projectId(project)}
            dates={project.year}
            title={project.href ? (
              <a className="project-title-link" href={project.href} target="_blank" rel="noopener noreferrer">
                {project.title}
              </a>
            ) : project.title}
          >
            <ul>
              {project.bullets.map((bullet, index) => <li key={index}>{bullet}</li>)}
            </ul>
            <ProjectMedia {...project} />
          </SectionEntry>
        </Fragment>
      ))}
    </SectionLayout>
  );
}

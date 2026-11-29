import { ExternalIcon } from "../../../components/ui/Icons";
import type { Project, ProjectSection } from "../data";
import { reachableLinks } from "../utils/siteLinks";

/** One part of the write-up: prose, a list of points, and a way deeper when the project's site is up. */
export function ProjectSectionView({ project, section }: { project: Project; section: ProjectSection }) {
    const more = reachableLinks(project, section.more);
    return (
        <section className="reading-screen__section">
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
            ))}
            {section.points && (
                <ul className="project-screen__points">
                    {section.points.map((point) => (
                        <li key={point}>{point}</li>
                    ))}
                </ul>
            )}
            {more.map((link) => (
                <a key={link.href} className="project-screen__more" href={link.href} target="_blank" rel="noreferrer">
                    {link.label} <ExternalIcon />
                </a>
            ))}
        </section>
    );
}

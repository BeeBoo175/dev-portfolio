import type { ProjectHighlight } from "../data";

/** The few numbers a reader should leave with, before any prose. */
export function ProjectHighlights({ highlights }: { highlights: readonly ProjectHighlight[] }) {
    return (
        <dl className="project-screen__highlights">
            {highlights.map((highlight) => (
                <div key={highlight.label} className="project-screen__highlight">
                    <dt>{highlight.value}</dt>
                    <dd>{highlight.label}</dd>
                </div>
            ))}
        </dl>
    );
}

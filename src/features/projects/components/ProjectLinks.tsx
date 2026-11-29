import { ExternalIcon } from "../../../components/ui/Icons";

export interface ResolvedLink {
    label: string;
    href: string;
    /** The main way in, drawn as the filled button. */
    primary?: boolean;
}

/** Ways into the project's own site and source, where the full detail lives. */
export function ProjectLinks({ links }: { links: readonly ResolvedLink[] }) {
    if (links.length === 0) {
        return null;
    }
    return (
        <nav className="project-screen__links" aria-label="Project links">
            {links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer" data-primary={link.primary || undefined}>
                    {link.label} <ExternalIcon />
                </a>
            ))}
        </nav>
    );
}

import type { ResolvedLink } from "../components/ProjectLinks";
import type { Project, ProjectLink } from "../data";

/** A project's own site address with a path on it, or null while that site is not deployed. */
export function siteHref(project: Pick<Project, "siteUrl">, path: string): string | null {
    return project.siteUrl ? `${project.siteUrl}${path}` : null;
}

/** The links that can be followed now: every one when the project's site is up, none otherwise. */
export function reachableLinks(
    project: Pick<Project, "siteUrl">,
    links: readonly ProjectLink[] | undefined,
): { label: string; href: string }[] {
    return (links ?? []).flatMap((link) => {
        const href = siteHref(project, link.path);
        return href ? [{ label: link.label, href }] : [];
    });
}

/** Reads the deployed address from the environment, without a trailing slash. */
export function readSiteUrl(value: string | undefined): string | undefined {
    const trimmed = value?.trim().replace(/\/+$/, "");
    return trimmed ? trimmed : undefined;
}

/** Everything the page can link to now: the project's site, with its first link as the main one, then its source. */
export function projectLinks(project: Pick<Project, "siteUrl" | "links" | "repoUrl">): ResolvedLink[] {
    const site = reachableLinks(project, project.links).map((link, index) => ({ ...link, primary: index === 0 }));
    const source = project.repoUrl ? [{ label: "Source on GitHub", href: project.repoUrl }] : [];
    return [...site, ...source];
}

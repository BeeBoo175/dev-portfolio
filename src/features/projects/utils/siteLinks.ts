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

/** A project with a separate site repository names each one; otherwise there is a single source link. */
function sourceLinks({ repoUrl, siteRepoUrl }: Pick<Project, "repoUrl" | "siteRepoUrl">): ResolvedLink[] {
    if (!repoUrl) {
        return [];
    }
    if (!siteRepoUrl) {
        return [{ label: "Source on GitHub", href: repoUrl }];
    }
    return [
        { label: "Model on GitHub", href: repoUrl },
        { label: "Site on GitHub", href: siteRepoUrl },
    ];
}

/** Everything the page can link to now: the project's site, with its first link as the main one, then its source. */
export function projectLinks(
    project: Pick<Project, "siteUrl" | "links" | "repoUrl" | "siteRepoUrl" | "demoUrl">,
): ResolvedLink[] {
    const site = reachableLinks(project, project.links).map((link, index) => ({
        ...link,
        // the live demo button is already the main way in when there is one
        primary: index === 0 && !project.demoUrl,
    }));
    return [...site, ...sourceLinks(project)];
}

import { describe, expect, it } from "vitest";
import { projectLinks, readSiteUrl, reachableLinks, siteHref } from "./siteLinks";

const LINKS = [
    { label: "Stats", path: "/stats.html" },
    { label: "Install", path: "/#install" },
];

describe("siteLinks", () => {
    it("joins a path onto the project's site", () => {
        expect(siteHref({ siteUrl: "https://bot.example" }, "/stats.html")).toBe("https://bot.example/stats.html");
    });

    it("offers no links until the site is deployed", () => {
        expect(siteHref({}, "/stats.html")).toBeNull();
        expect(reachableLinks({}, LINKS)).toEqual([]);
        expect(reachableLinks({}, undefined)).toEqual([]);
    });

    it("resolves every link once the site is up", () => {
        expect(reachableLinks({ siteUrl: "https://bot.example" }, LINKS)).toEqual([
            { label: "Stats", href: "https://bot.example/stats.html" },
            { label: "Install", href: "https://bot.example/#install" },
        ]);
    });

    it("cleans the address read from the environment", () => {
        expect(readSiteUrl("http://localhost:5181/")).toBe("http://localhost:5181");
        expect(readSiteUrl("  ")).toBeUndefined();
        expect(readSiteUrl(undefined)).toBeUndefined();
    });

    it("lists the source after the site links, and only the first site link is the main one", () => {
        const project = { siteUrl: "https://bot.example", links: LINKS, repoUrl: "https://github.com/me/bot" };
        expect(projectLinks(project)).toEqual([
            { label: "Stats", href: "https://bot.example/stats.html", primary: true },
            { label: "Install", href: "https://bot.example/#install", primary: false },
            { label: "Source on GitHub", href: "https://github.com/me/bot" },
        ]);
    });

    it("names both repositories when the site has its own", () => {
        const project = { repoUrl: "https://github.com/me/bot", siteRepoUrl: "https://github.com/me/bot-site" };
        expect(projectLinks(project)).toEqual([
            { label: "Model on GitHub", href: "https://github.com/me/bot" },
            { label: "Site on GitHub", href: "https://github.com/me/bot-site" },
        ]);
    });

    it("shows nothing for a project with no site and no public source", () => {
        expect(projectLinks({ links: LINKS })).toEqual([]);
    });
});

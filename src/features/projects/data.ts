import type { StatusKind } from "../status/types";
import { readSiteUrl } from "./utils/siteLinks";

const SUIKA_SITE_URL = readSiteUrl(import.meta.env.VITE_SUIKA_SITE_URL) ?? "https://suika-bot-site.vercel.app";

/** A page on the project's own site, as a path from its address. */
export interface ProjectLink {
    label: string;
    path: string;
}

/** A figure a reader should leave with, and what it measures. */
export interface ProjectHighlight {
    value: string;
    label: string;
}

export interface ProjectSection {
    heading: string;
    paragraphs: string[];
    /** Short items, for what was done or decided. */
    points?: string[];
    /** Where the full detail lives on the project's own site. */
    more?: ProjectLink[];
}

export interface Project {
    slug: string;
    name: string;
    /** The short line beside the name in the project list. */
    headline: string;
    summary: string;
    builtWith: { group: string; tools: string[] }[];
    /** The few figures that sum up the result, shown before the write-up. */
    highlights?: ProjectHighlight[];
    /** The project's own site, when it is deployed; its links stay hidden until then. */
    siteUrl?: string;
    /** Ways into that site, shown under the summary. */
    links?: ProjectLink[];
    sections: ProjectSection[];
    /** Scope or ownership caveat shown at the end of the page. */
    note: string;
    /** Where the live demo reports which of its parts are ready, waking or down. */
    statusUrl?: string;
    /** How statusUrl is read; a readiness report unless the demo is a static site. */
    statusKind?: StatusKind;
    /** The live demo itself. */
    demoUrl?: string;
    /** The source repository, once it is public. */
    repoUrl?: string;
    /** The repository of the project's own site, when it is kept apart from the main source. */
    siteRepoUrl?: string;
}

/** Facts come from each project's own manifests, documents and training code. */
export const PROJECTS: Project[] = [
    {
        slug: "apexauto",
        name: "ApexAuto",
        headline: "Next.js and .NET",
        summary:
            "A web system for a used car dealership. Customers use it to buy and sell cars, and staff use it to run the work behind each one.",
        builtWith: [
            { group: "Front end", tools: ["Next.js", "React", "TypeScript", "CSS Modules", "Recharts"] },
            { group: "Back end", tools: ["C#", ".NET 10", "ASP.NET Core", "Entity Framework Core", "ASP.NET Identity"] },
            { group: "Data and files", tools: ["PostgreSQL", "S3-compatible storage", "QuestPDF", "SkiaSharp"] },
            { group: "Tooling", tools: ["Docker Compose", "Mailpit", "xUnit", "Playwright", "Serilog"] },
        ],
        sections: [
            {
                heading: "Why I built it",
                paragraphs: [
                    "It started as a university project I wrote in Java. I rebuilt it with web technologies and .NET to learn how to build a more robust enterprise application, one with more moving parts.",
                ],
            },
            {
                heading: "What it does",
                paragraphs: [
                    "Buyers browse inspected cars, reserve one with a deposit that holds it for 48 hours, and book test drives. Sellers upload photos, get an estimated value and book a trade-in appointment.",
                    "Staff have dashboards for intake, workshop inspection and repairs, listings, sales and delivery. What someone can do depends on their role and branch, and the server checks it.",
                ],
            },
            {
                heading: "The moving parts",
                paragraphs: [
                    "Each car keeps one record from intake to sale, including a signed 210-point inspection and a history that shows who did what. Around that record are the API, the database, file storage for photos, email and generated PDF documents.",
                ],
            },
        ],
        note: "Still in development. It runs on demo data and is not a real dealership.",
        statusUrl: "https://apexauto-two.vercel.app/api/readiness",
        demoUrl: "https://apexauto-two.vercel.app",
        repoUrl: "https://github.com/BeeBoo175/apexauto",
    },
    {
        slug: "suika-bot",
        name: "Suika Bot",
        headline: "Model training in PyTorch",
        summary:
            "A bot that plays suika.world, a fruit merging game. I wrote the physics simulator, trained the model in PyTorch and made it run in the browser as a bookmark.",
        highlights: [
            { value: "60%", label: "of held-out games pass 5,500 points" },
            { value: "21", label: "training runs, compared on the same games" },
            { value: "1.9×", label: "more games an hour from the Rust engine than from Node workers" },
        ],
        siteUrl: SUIKA_SITE_URL,
        statusUrl: `${SUIKA_SITE_URL}/`,
        statusKind: "static",
        demoUrl: SUIKA_SITE_URL,
        repoUrl: "https://github.com/BeeBoo175/suika-bot",
        siteRepoUrl: "https://github.com/BeeBoo175/suika-bot-site",
        links: [
            { label: "Stats and design decisions", path: "/stats.html" },
        ],
        builtWith: [
            { group: "Training", tools: ["Python", "PyTorch", "NumPy", "ONNX"] },
            { group: "Simulation", tools: ["Rapier physics", "Rust", "PyO3", "Rayon", "Node.js"] },
            { group: "In the browser", tools: ["TypeScript", "ONNX Runtime Web", "Vite showcase site"] },
            { group: "Testing", tools: ["pytest", "Ruff", "Vitest"] },
        ],
        sections: [
            {
                heading: "What I built",
                paragraphs: [
                    "I rebuilt the game's physics so training, testing and the browser all run the same game. The model reads the board and picks one of 32 columns to drop each fruit in.",
                ],
            },
            {
                heading: "How it works",
                paragraphs: [
                    "It copies 200 expert games first, then plays itself, with a search two drops ahead that the network learns from. Training runs on a Rust version of the engine because it needs millions of games, and it plays 1.9 times as many drops an hour as Node workers did on my desktop. The finished model is a 22 MB file that runs in the page.",
                ],
                more: [
                    { label: "The pipeline", path: "/stats.html#built" },
                    { label: "Why Rust", path: "/stats.html#rust" },
                ],
            },
            {
                heading: "Results",
                paragraphs: [
                    "60% of games pass 5,500 points on games that were kept out of choosing the model. The best single game scored 26,790. The baseline recipe gets 47% on the comparison games. I tested seven recipes, three runs each, on identical fruit sequences. The scores come from the simulator, and I have not measured the live game.",
                ],
                more: [{ label: "Charts and numbers", path: "/stats.html#recipes" }],
            },
        ],
        note: "Still in progress. An unofficial fan project, not affiliated with or endorsed by Suika World. The watermelon artwork belongs to Suika World.",
    },
];

export function findProject(slug: string | undefined): Project | undefined {
    return PROJECTS.find((project) => project.slug === slug);
}

export const getProjectPath = (project: Project) => `/projects/${project.slug}`;

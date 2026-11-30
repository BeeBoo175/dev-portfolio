import { describe, expect, it } from "vitest";
import { deriveSnapshot, explainStatus, shownParts } from "./statusModel";
import { staticReport } from "./staticReport";

const NOW = new Date("2026-11-30T00:00:00Z");

describe("static site status", () => {
    it("is ready when the page answers", () => {
        const snapshot = deriveSnapshot(staticReport(true, NOW), 0, true);
        expect(snapshot.state).toBe("ready");
        expect(explainStatus(snapshot, "static")).toBe("Deployed on Vercel.");
    });

    it("is down when the page answers with an error", () => {
        expect(deriveSnapshot(staticReport(false, NOW), 0, true).state).toBe("down");
    });

    it("lists only the website", () => {
        expect(shownParts("static")).toEqual(["site"]);
    });
});

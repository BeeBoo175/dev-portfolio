import type { ReadinessReport } from "../types";

/** A static site has no parts behind it, so how its page answered is the whole report. */
export function staticReport(ok: boolean, checkedAt: Date): ReadinessReport {
    return {
        status: ok ? "ready" : "unavailable",
        checkedAt: checkedAt.toISOString(),
        parts: {
            site: ok ? "ready" : "down",
            api: "not-checked",
            database: "not-checked",
            storage: "not-checked",
        },
    };
}

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { statusStore } from "../store";
import type { StatusKind, StatusSnapshot } from "../types";

const SERVER_SNAPSHOT: StatusSnapshot = { state: "checking", report: null, exhausted: false, refreshing: false };

/** The live state of a project's demo, asked for in the background without holding up the page. */
export function useProjectStatus(url: string, kind: StatusKind = "readiness") {
    // a stable subscription: a new one every render would look like the last watcher leaving
    const subscribe = useCallback((listener: () => void) => statusStore.subscribe(url, listener, kind), [url, kind]);
    const snapshot = useSyncExternalStore(
        subscribe,
        () => statusStore.getSnapshot(url, kind),
        () => SERVER_SNAPSHOT
    );

    useEffect(() => {
        statusStore.start(url, kind);
    }, [url, kind]);

    const recheck = useCallback(() => statusStore.recheck(url), [url]);

    return { ...snapshot, recheck };
}

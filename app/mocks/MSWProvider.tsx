"use client";

import { useEffect, useState } from "react";

const isMocking = process.env.NODE_ENV === "development";

let workerPromise: Promise<unknown> | undefined;

function startWorker() {
  if (!workerPromise) {
    workerPromise = import("./browser").then(({ worker }) =>
      worker.start({ onUnhandledRequest: "bypass" })
    );
  }
  return workerPromise;
}

export function MSWProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(!isMocking);

  useEffect(() => {
    if (!isMocking) return;
    startWorker().then(() => setReady(true));
  }, []);

  if (!ready) return null;

  return <>{children}</>;
}
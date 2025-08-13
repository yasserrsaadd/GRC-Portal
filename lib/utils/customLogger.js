export function setupCustomLogger(env = process.env.NODE_ENV) {
  const originalLog = console.log;
  const originalError = console.error;

  let isLogging = false;

  console.log = (...args) => {
    if (isLogging) return;
    isLogging = true;

    try {
      const location = getSimpleLocation();

      if (env === "development") {
        // Just show location and the actual message, keep it simple
        const messages = args
          .map((arg) =>
            typeof arg === "object" && arg !== null
              ? JSON.stringify(arg, null, 2)
              : String(arg)
          )
          .join(" ");
        originalLog(`[${location}]\n${messages}`);
      } else {
        sendToBackend({ type: "log", location, data: args });
      }
    } finally {
      isLogging = false;
    }
  };

  console.error = (error, ...rest) => {
    if (isLogging) return;
    isLogging = true;

    try {
      const location = getSimpleLocation();

      if (env === "development") {
        if (error instanceof Error) {
          originalError(`[${location}] Error: ${error.message}`);
        } else {
          const messages = [error, ...rest]
            .map((arg) =>
              typeof arg === "object" && arg !== null
                ? JSON.stringify(arg, null, 2)
                : String(arg)
            )
            .join(" ");
          originalError(`[${location}]\n${messages}`);
        }
      } else {
        const payload =
          error instanceof Error
            ? {
                type: "error",
                location,
                message: error.message,
                stack: error.stack,
                extra: rest,
              }
            : { type: "error", location, data: [error, ...rest] };
        sendToBackend(payload);
      }
    } finally {
      isLogging = false;
    }
  };

  function getSimpleLocation() {
    const stack = new Error().stack?.split("\n");
    // Look for the first line that's not from this logger file
    for (let i = 2; i < Math.min(stack?.length || 0, 10); i++) {
      const line = stack[i];
      if (line && !line.includes("customLogger.js")) {
        // Handle webpack-internal paths (Next.js development)
        const webpackMatch = line.match(
          /webpack-internal:\/\/\/\(rsc\)\/\.\/(.+):(\d+):(\d+)/
        );
        if (webpackMatch) {
          const [, file, lineNum] = webpackMatch;
          const fileName = file.split(/[\/\\]/).pop() || file;
          return `${fileName}:${lineNum}`;
        }

        // Handle regular file paths
        const match = line.match(/at\s+(?:.*\s+)?\(?([^)]+):(\d+):(\d+)\)?/);
        if (match) {
          const [, file, lineNum] = match;
          // Skip Next.js internal files
          if (
            file.includes("next/dist") ||
            file.includes("node_modules") ||
            file.includes("app-page.runtime.dev.js")
          ) {
            continue;
          }
          // Extract just the filename from the path
          const fileName = file.split(/[\/\\]/).pop() || file;
          return `${fileName}:${lineNum}`;
        }
      }
    }
    return "unknown";
  }

  function sendToBackend(payload) {
    try {
      fetch("/api/logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          timestamp: new Date().toISOString(),
          ...payload,
        }),
      }).catch(() => {});
    } catch {}
  }
}

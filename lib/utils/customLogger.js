export function setupCustomLogger(env = process.env.NODE_ENV) {
  const originalLog = console.log;
  const originalError = console.error;

  console.log = (...args) => {
    const location = getLogLocation();

    if (env === 'development') {
      originalLog(`${location}`, ...args);
    } else {
      sendToBackend({ type: 'log', location, data: args });
    }
  };

  console.error = (error, ...rest) => {
    const location = getLogLocation();

    if (env === 'development') {
      if (error instanceof Error) {
        originalError(
          `[${location}]`,
          `Error Message: ${error.message}`,
          `\nStack Trace:\n${error.stack}`,
          ...rest
        );
      } else {
        originalError(`[${location}]`, error, ...rest);
      }
    } else {
      const payload = error instanceof Error
        ? { type: 'error', location, message: error.message, stack: error.stack, extra: rest }
        : { type: 'error', location, data: [error, ...rest] };
      sendToBackend(payload);
    }
  };

  function getLogLocation() {
    const stack = new Error().stack?.split('\n');
    // Example stack line: "    at fetchUser (pages/index.js:5:11)"
    const callerLine = stack?.[3] || stack?.[2];
    const match = callerLine?.match(/(?:\()?(.*):(\d+):(\d+)\)?$/);
    if (match) {
      const [, file, line, col] = match;
      return `${file}:${line}:${col}`;
    }
    return 'unknown';
  }

  function sendToBackend(payload) {
    try {
      fetch('/api/logs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          timestamp: new Date().toISOString(),
          ...payload
        })
      }).catch(() => {});
    } catch {}
  }
}

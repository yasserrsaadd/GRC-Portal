export function normalizePath(path: string): string {
    // Remove query params and hash
    const basePath = path.split(/[?#]/)[0];

    // Remove trailing slashes
    return basePath.replace(/\/+$/, '');
}

import { normalizePath } from '@/lib/utils';

describe('normalizePath', () => {
    test('removes trailing slashes', () => {
        expect(normalizePath('/dashboard/')).toBe('/dashboard');
        expect(normalizePath('/admin/settings///')).toBe('/admin/settings');
    });

    test('does not affect paths without trailing slashes', () => {
        expect(normalizePath('/about')).toBe('/about');
        expect(normalizePath('/')).toBe('');
    });

    test('handles empty string', () => {
        expect(normalizePath('')).toBe('');
    });

    test('handles query params', () => {
        expect(normalizePath('/dashboard?test=1')).toBe('/dashboard');
    });

    test('handles hash', () => {
        expect(normalizePath('/dashboard#test')).toBe('/dashboard');
    });

    test('handles multiple query params', () => {
        expect(normalizePath('/dashboard?test=1&page=2')).toBe('/dashboard');
    });

    test('handles multiple hash', () => {
        expect(normalizePath('/dashboard#test#test2')).toBe('/dashboard');
    });

    test('handles multiple query params and hash', () => {
        expect(normalizePath('/dashboard?test=1&page=2#test#test2')).toBe('/dashboard');
    });

    test('handles multiple query params and hash with trailing slash', () => {
        expect(normalizePath('/dashboard?test=1&page=2#test#test2/')).toBe('/dashboard');
    });

    test('handles multiple query params and hash with trailing slash and query params', () => {
        expect(normalizePath('/dashboard?test=1&page=2#test#test2/')).toBe('/dashboard');
    });

    test('handles multiple query params and hash with trailing slash and query params and hash', () => {
        expect(normalizePath('/dashboard?test=1&page=2#test#test2/')).toBe('/dashboard');
    });
});

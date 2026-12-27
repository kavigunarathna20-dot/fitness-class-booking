import { afterEach, describe, expect, it, vi } from 'vitest';
import { sampleClass } from '../test/fixtures';
import { fetchClasses } from './classService';

describe('fetchClasses', () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('returns the classes when the request succeeds', async () => {
        vi.stubGlobal(
            'fetch',
            vi.fn().mockResolvedValue({ ok: true, json: async () => [sampleClass] }),
        );

        await expect(fetchClasses()).resolves.toEqual([sampleClass]);
    });

    it('throws a readable error when the request fails', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }));

        await expect(fetchClasses()).rejects.toThrow('Could not load classes (status 404).');
    });
});
const fileName =
  (new Error().stack || '').split('\n')[2]?.match(/\((.*):\d+:\d+\)/)?.[1] || 'Unknown file';

test.skip('Empty test file', () => {
  console.log(`✅ Skipped empty test file: ${fileName}`);
});

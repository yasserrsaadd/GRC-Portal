function getUniqueYearEmissions(data: any) {
  if (!data) return [];
  const yearMap = new Map();

  for (const emissionType in data) {
    const entries = data[emissionType];
    for (const entry of entries) {
      const year = entry.year;
      const value = entry.emission_value;
      if (yearMap.has(year)) {
        yearMap.set(year, yearMap.get(year) + value);
      } else {
        yearMap.set(year, value);
      }
    }
  }

  const result = Array.from(yearMap.entries()).map(
    ([year, emission_value]) => ({
      year,
      emission_value,
    })
  );
  result.sort((a, b) => a.year - b.year);
  return result;
}
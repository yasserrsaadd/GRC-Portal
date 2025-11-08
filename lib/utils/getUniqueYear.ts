interface EmissionEntry {
  year: number;
  emission_value: number;
}

interface EmissionData {
  [key: string]: EmissionEntry[];
}

export function getUniqueYearEmissions(data: EmissionData | undefined): Array<{ year: number; emission_value: number }> {
  if (!data) return [];
  const yearMap = new Map<number, number>();

  for (const emissionType in data) {
    if (!Array.isArray(data[emissionType])) continue;
    
    for (const entry of data[emissionType]) {
      const year = Number(entry.year);
      const value = Number(entry.emission_value) || 0;
      
      if (isNaN(year)) continue;
      
      yearMap.set(year, (yearMap.get(year) || 0) + value);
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
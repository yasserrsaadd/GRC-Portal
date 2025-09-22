// Accept enum values plus lower/upper-cased enum keys (string-only keys)
type Variantish<T extends Record<string, string>> =
  | T[keyof T]
  | Lowercase<Extract<keyof T, string>>
  | Uppercase<Extract<keyof T, string>>;

export function normalizeVariant<VariantType extends Record<string, string>>(
  enumObj: VariantType,
  variant: Variantish<VariantType> | string,
): VariantType[keyof VariantType] {
  if (typeof variant === "string") {
    // 1) Direct value match (exact or case-insensitive)
    for (const v of Object.values(enumObj)) {
      if (v === variant) return v as VariantType[keyof VariantType];
      if (v.toLowerCase() === variant.toLowerCase())
        return v as VariantType[keyof VariantType];
    }

    // 2) Match by key (case-insensitive)
    const matchKey = (Object.keys(enumObj) as Array<keyof VariantType>).find(
      (k) => String(k).toLowerCase() === variant.toLowerCase()
    );
    if (matchKey) return enumObj[matchKey];
  }

  // Already a valid enum value
  return variant as VariantType[keyof VariantType];
}

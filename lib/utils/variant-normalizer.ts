export function normalizeVariant<
  VariantType extends Record<keyof VariantType, string>,
>(
  enumObj: VariantType,
  variant: VariantType[keyof VariantType] | string,
): VariantType[keyof VariantType] {
  if (typeof variant === "string") {
    const key = Object.keys(enumObj).find(
      (k) => k.toLowerCase() === variant.toLowerCase(),
    );
    if (key && enumObj[key as keyof VariantType]) {
      return enumObj[key as keyof VariantType];
    }
  }
  return variant as VariantType[keyof VariantType];
}

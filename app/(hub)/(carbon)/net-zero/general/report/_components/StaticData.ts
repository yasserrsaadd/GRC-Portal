export const btnStyle =
  "border border-border-default flex items-center px-4 justify-center w-[195px] h-[56px] text-[17px] font-bold rounded-lg text-primary border-primary bg-background hover:text-primary-foreground hover:bg-primary";

export const linkStyle =
  "border border-border-default flex items-center px-4 justify-between w-[195px] h-[56px] text-sm font-bold rounded-lg text-primary-foreground bg-primary ease-out duration-200 hover:translate-y-2 hover:bg-primary/70";

export function formatNumber(value: number) {
  if (value >= 1_000_000_000_000) {
    return (value / 1_000_000_000_000)?.toFixed(2) + "T";
  } else if (value >= 1_000_000_000) {
    return (value / 1_000_000_000)?.toFixed(2) + "B";
  } else if (value >= 1_000_000) {
    return (value / 1_000_000)?.toFixed(2) + "M";
  } else if (value >= 1_000) {
    return (value / 1_000)?.toFixed(2) + "K";
  }
  return value?.toFixed(2);
}


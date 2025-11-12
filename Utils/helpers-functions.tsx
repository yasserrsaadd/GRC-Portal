import { toast } from "sonner";

export const formateTextFunction = (str='') => {
    // Remove asterisks and trim
    const cleanStr = str.replace(/\*/g, '').trim();
    
    // Replace underscores with spaces
    const withSpaces = cleanStr.replace(/_/g, ' ');
    
    // Capitalize first letter, make rest lowercase
    const formatted = withSpaces.charAt(0).toUpperCase() + 
                     withSpaces.slice(1).toLowerCase();
                     
    return formatted;
  };

export const notifyMsg = (txt: string, color = "green", closeTime = 5000) => {
  toast(txt);
};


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

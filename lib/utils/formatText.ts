import { toast } from "sonner";

export const formateTextFunction = (str = "") => {
  const cleanStr = str.replace(/\*/g, "").trim();

  const withSpaces = cleanStr.replace(/_/g, " ");

  const formatted =
    withSpaces.charAt(0).toUpperCase() + withSpaces.slice(1).toLowerCase();
  return formatted;
};

/**
 * Displays a toast notification using Sonner.
 * @param {string} txt - The message to display.
 * @param {string} color - The type of toast. Maps to Sonner functions:
 * @param {number} closeTime - The duration (in ms) the toast should be visible.
 */
export const notifyMsg = (
  txt: string,
  color: string = "green",
  closeTime: number = 5000
) => {
  const options = {
    duration: closeTime,
  };

  switch (color) {
    case "green":
      toast.success(txt, options);
      break;
    case "red":
      toast.error(txt, options);
      break;
    case "yellow":
      toast.warning(txt, options);
      break;
    case "blue":
      toast.info(txt, options);
      break;
    default:
      toast(txt, options);
      break;
  }
};
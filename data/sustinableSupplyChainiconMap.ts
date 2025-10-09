import { BiLeaf } from "react-icons/bi";
import { CiShare2 } from "react-icons/ci";
import { FaChartBar, FaRegFileAlt } from "react-icons/fa";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { IoShieldOutline } from "react-icons/io5";
import { MdInsertChartOutlined, MdOutlineFileDownload } from "react-icons/md";
import { PiBuildingApartmentLight, PiUsersThree } from "react-icons/pi";
import { RiGlobalLine } from "react-icons/ri";

export const iconMap = {
  leaf: BiLeaf,
  shield: IoShieldOutline,
  globe: RiGlobalLine,
  chart: MdInsertChartOutlined,
  checkmarkCircle: IoMdCheckmarkCircleOutline,
  share: CiShare2,
  chartBar: FaChartBar,
  file: FaRegFileAlt,
  download: MdOutlineFileDownload,
  building: PiBuildingApartmentLight,
  users: PiUsersThree,
} as const;

export type IconKey = keyof typeof iconMap;

/**
 * Utility function to get an icon component by key
 * @param iconKey - The key of the icon to retrieve
 * @param size - The size of the icon (default: 24)
 * @returns The icon component or null if key not found
 */
import React from "react";

export function getIcon(iconKey: IconKey | null | undefined, size: number = 24) {
  if (!iconKey || !iconMap[iconKey]) {
    return null;
  }
  const IconComponent = iconMap[iconKey];
  return React.createElement(IconComponent, { size });
}
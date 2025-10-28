import type { IconType } from 'react-icons';
import { BiShieldQuarter } from 'react-icons/bi';
import { FaCrown } from 'react-icons/fa';
import { FaUser, FaUserShield } from 'react-icons/fa6';
import {
    FiDollarSign,
    FiDownload,
    FiFileText,
    FiFolder,
    FiHardDrive,
    FiPieChart,
    FiSettings,
    FiTrendingUp,
    FiUserCheck,
    FiUserMinus,
    FiUserPlus,
    FiUsers,
} from 'react-icons/fi';
import { IoEye } from 'react-icons/io5';
import { MdAnalytics } from 'react-icons/md';
import { RiUserSearchFill } from 'react-icons/ri';

type IconRegistry = Record<string, IconType>;

const iconRegistry: IconRegistry = {
  BiShieldQuarter,
  FaCrown,
  FaUser,
  FaUserShield,
  FiDollarSign,
  FiDownload,
  FiFileText,
  FiFolder,
  FiHardDrive,
  FiPieChart,
  FiSettings,
  FiTrendingUp,
  FiUserCheck,
  FiUserMinus,
  FiUserPlus,
  FiUsers,
  IoEye,
  MdAnalytics,
  RiUserSearchFill,
};

export const getIconComponent = (name?: string): IconType | null => {
  if (!name) return null;
  return iconRegistry[name] ?? null;
};

import Link from "next/link";
import type React from "react";
import { BsStars } from "react-icons/bs";
import { Button } from "../common";

type AiButtonProps = {
  title: string;
  isLoading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  extraStyle?: string;
  aiIcon?: boolean;
  isLink?: boolean;
  link?: string;
  target?: string;
};

const AiButton: React.FC<AiButtonProps> = ({
  title,
  isLoading = false,
  disabled = false,
  onClick,
  extraStyle = '',
  aiIcon = false,
  isLink = false,
  link,
  target,
}) => {

  if (isLink && link) {
    return (
      <Link
        href={link}
        target={target}
        className={`py-2 text-white bg-gradient-to-r from-[#2C5A8C] via-[#1C889C] to-[#13B1A8] hover:bg-[#e6f3f4] hover:text-white rounded-lg lg:min-w-[130px] flex justify-center items-center border-0 ${extraStyle}`}
      >
        
      {aiIcon && 
          <BsStars size={20} />
      }
        {title}
      </Link>
    );
  }

  return (
    <Button
      disabled={isLoading || disabled}
      className={`${isLoading || disabled ? 'cursor-not-allowed bg-gray-500 text-white' : 'text-white bg-gradient-to-r from-[#2C5A8C] via-[#1C889C] to-[#13B1A8]'} hover:bg-[#e6f3f4] rounded-lg lg:min-w-[130px] flex justify-center items-center gap-2 border-0 ${extraStyle}`}
      type="button"
      onClick={() => onClick && onClick()}
    >
      {aiIcon && 
          <BsStars size={20} />
      }
      {title}
    </Button>
  );
}

export default AiButton;

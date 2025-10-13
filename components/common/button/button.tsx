import { type ButtonProps, ButtonVariant } from "@/lib/types";
import { cn, normalizeVariant } from "@/lib/utils";

const variantStyles: Record<ButtonVariant, string> = {
  [ButtonVariant.Primary]: "bg-accent text-on-accent hover:bg-accent-hover",
  [ButtonVariant.Outlined]:
    "border border-accent text-accent hover:bg-accent hover:text-on-accent border-2",
  [ButtonVariant.Ghost]: "text-accent hover:bg-[var(--bg-color-accent)]/20",
};

const baseStyles = "px-4 py-2 rounded-lg transition-colors cursor-pointer relative";

const Button = ({
  variant = ButtonVariant.Primary,
  as: Component = "button",
  className,
  ...props
}: ButtonProps) => {
  const normalizedVariant = normalizeVariant(ButtonVariant, variant);

  return (
    <Component
      className={cn(baseStyles, variantStyles[normalizedVariant], className)}
      {...props}
    />
  );
};

export default Button;

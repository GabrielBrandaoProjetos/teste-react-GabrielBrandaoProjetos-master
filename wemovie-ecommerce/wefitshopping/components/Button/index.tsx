import classNames from "classnames";
import { ButtonHTMLAttributes } from "react";
import { IconType } from "react-icons";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: "standard" | "counter";
  color?: string;
  Icon?: IconType;
  count?: number;
  width?: string;
  hover?: string;
}

export function Button({
  variant = "standard",
  label,
  color = "bg-button-blue",
  hover = "hover:bg-button-blue-hover",
  count = 0,
  Icon,
  width = "w-full",
  ...rest
}: ButtonProps) {
  return (
    <button
      className={classNames(
        "h-10 flex items-center justify-center gap-3 text-white px-4 py-2 rounded cursor-pointer",
        {
          [color]: true,
          [hover]: true,
          [width]: true,
        }
      )}
      {...rest}
    >
      <span className="text-xs">
        {Icon && <Icon className="inline" size={13} />}
        {variant == "counter" && <> {count}</>}
      </span>
      <p className="font-bold text-xs tracking-wider">{label}</p>
    </button>
  );
}

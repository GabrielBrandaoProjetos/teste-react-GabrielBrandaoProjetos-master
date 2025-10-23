import classNames from "classnames";
import { ButtonHTMLAttributes } from "react";
import { IconBaseProps, IconBase, IconType } from "react-icons";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  color?: string;
  size?: number;
  disablePadding?: boolean;
  Icon?: IconType;
}

export function IconButton({
  color = "var(--color-button-blue)",
  size = 24,
  disablePadding = false,
  Icon,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={classNames(
        "bg-transparent hover:bg-button-blue-hover cursor-pointer",
        {
          "p-0": disablePadding,
          "p-2": !disablePadding,
        }
      )}
      {...rest}
    >
      {Icon && <Icon color={color} size={size} />}
    </button>
  );
}

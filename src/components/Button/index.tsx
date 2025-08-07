import React, { memo } from "react";
import { ButtonProps } from "../../models/button";
import { buttonClasses } from "./consts";
import { ButtonModes } from "../../models/enums";

const Button: React.FC<ButtonProps> = ({
  type,
  onClick,
  children,
  className = "",
  disabled = false,
}) => {
  let defaultButtonClasses: string;
  switch (type) {
    case ButtonModes.PRIMARY:
      defaultButtonClasses = buttonClasses.primary;
      break;
    case ButtonModes.DELETE:
      defaultButtonClasses = buttonClasses.delete;
      break;
    case ButtonModes.SECONDARY:
      defaultButtonClasses = buttonClasses.secondary;
      break;
    default:
      defaultButtonClasses = buttonClasses.default;
      break;
  }

  const classes = defaultButtonClasses + " " + className;

  return (
    <button disabled={disabled} onClick={onClick} className={classes}>
      {children}
    </button>
  );
};

export default memo(Button);

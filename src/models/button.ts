import React from "react";
import { ButtonModes } from "./enums";

export type ButtonProps = {
  type: "delete" | "primary" | "secondary" | ButtonModes;
  onClick: (e: React.MouseEvent) => void;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
};

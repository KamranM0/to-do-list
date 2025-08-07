import {
  FieldErrors,
  FieldValues,
  RegisterOptions,
  UseFormRegister,
} from "react-hook-form";
import { InputModes } from "./enums";

export type ITaskForm = {
  title: string;
  description: string;
  phone: string;
  email: string;
};
export type FormFieldType<T extends FieldValues> = {
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
  rules: RegisterOptions<T>;
  placeholder?: string;
  name: keyof T;
  label: string;
  type?: InputModes;
};

export type FieldOptionsType<T> = {
  name: keyof T;
  label: string;
  placeholder: string;
};

export type FormFieldMap<T> = Record<keyof T, FieldOptionsType<T>>;

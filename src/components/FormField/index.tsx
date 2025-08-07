import React from "react";
import ErrorMessage from "../ErrorMessage";
import { FormFieldType } from "../../models/form";
import { ITask } from "../../models/task";
import { InputModes } from "../../models/enums";

const FormField: React.FC<FormFieldType<ITask>> = ({
  register,
  errors,
  rules,
  placeholder,
  name,
  label,
  type = InputModes.INPUT,
}) => {
  return (
    <>
      <label>{label}</label>
      {type === InputModes.TEXTAREA ? (
        <textarea
          {...register(name, rules)}
          placeholder={placeholder}
          className="p-1 border-1 border-black rounded-sm min-h-[200px]"
        ></textarea>
      ) : (
        <input
          {...register(name, rules)}
          placeholder={placeholder}
          className="p-1 border-1 border-black rounded-sm w-full"
        ></input>
      )}

      {errors[name] && <ErrorMessage message={errors[name].message} />}
    </>
  );
};

export default FormField;

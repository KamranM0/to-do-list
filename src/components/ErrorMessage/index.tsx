import React from "react";

type ErrorMessageProps = {
  message: string | undefined;
};

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return <h1 className="text-sm font-light text-red-500">{message}</h1>;
};

export default ErrorMessage;

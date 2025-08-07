import React from "react";
import Button from "../Button";
import { useNavigate } from "react-router-dom";

const BackButton: React.FC = () => {
  const navigate = useNavigate();

  const onBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  return (
    <Button type="secondary" onClick={onBack} className="absolute right-0">
      Back
    </Button>
  );
};

export default BackButton;

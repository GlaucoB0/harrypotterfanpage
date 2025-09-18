import React, { ReactNode } from "react";
import { Btn } from "./Style/Button";

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
};

const Button = ({ children, onClick, type = "button" }: ButtonProps) => {
  return (
    <Btn type={type} onClick={onClick}>
      {children}
    </Btn>
  );
};

export default Button;

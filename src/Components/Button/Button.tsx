import React, { ReactNode } from 'react'
import { Btn } from './Style/Button'

type ButtonProps = {
  children: ReactNode,
  onClick?: () => void
}

const Button = ({children, onClick}: ButtonProps) => {
  return (
    <Btn onClick={onClick}>{children}</Btn>
  )
}

export default Button
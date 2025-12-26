import { ReactNode } from 'react';

const BUTTON_VARIANTS = {
  primary: "bg-engineering-blue hover:bg-engineering-light-blue text-white",
  secondary: "bg-engineering-accent hover:bg-violet-700 text-white",
  outline: "border border-gray-300 hover:border-engineering-blue text-gray-700 hover:text-engineering-blue",
  'outline-dark': "border border-engineering-gray hover:border-engineering-light-blue text-engineering-gray hover:text-white",
  ghost: "hover:bg-gray-100 text-gray-700",
} as const;

type ButtonVariant = keyof typeof BUTTON_VARIANTS;

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
}

export default function Button({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}: ButtonProps) {
  const base = "px-6 py-3 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed";
  
  return (
    <button className={`${base} ${BUTTON_VARIANTS[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
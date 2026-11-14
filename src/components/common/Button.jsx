import React from 'react';
import './Button.scss';

const Button = ({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'icon'
  size = 'md', // 'sm' | 'md' | 'lg'

  className = '',
  onClick,
  type = 'button',
  ...props
}) => {
  return (
    <button
      type={type}
      className={`app-btn app-btn--${variant} app-btn--${size} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children && <span className="app-btn__text">{children}</span>}
    </button>
  );
};

export default Button;

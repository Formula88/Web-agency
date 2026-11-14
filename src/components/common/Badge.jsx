import React from 'react';
import './Badge.scss';

const Badge = ({ children, className = '', icon, variant = 'default' }) => {
  return (
    <div className={`app-badge app-badge--${variant} ${className}`}>
      {icon && <span className="app-badge__icon">{icon}</span>}
      <span className="app-badge__text">{children}</span>
    </div>
  );
};

export default Badge;

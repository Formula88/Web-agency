import React from 'react';
import './BurgerButton.scss';

const BurgerButton = ({ checked, onChange, id = 'burger-toggle', className = '' }) => {
  return (
    <div className={`burger-wrapper ${className}`}>
      <label className="burger" htmlFor={id}>
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={onChange}
          aria-label="منوی ناوبری"
        />
        <span />
        <span />
        <span />
      </label>
    </div>
  );
};

export default BurgerButton;

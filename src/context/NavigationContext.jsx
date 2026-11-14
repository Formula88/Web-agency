import React, { createContext, useContext, useState } from 'react';

const NavigationContext = createContext();

const initialNavLinks = [
  { id: 'home', title: 'خانه', path: '/' },
  { id: 'services', title: 'خدمات', path: '/services' },
  { id: 'portfolio', title: 'نمونه‌کارها', path: '/portfolio' },
  { id: 'about', title: 'درباره ما', path: '/about' },
  { id: 'contact', title: 'تماس با ما', path: '/contact' },
];

export const NavigationProvider = ({ children, initialLinks = initialNavLinks }) => {
  const [navLinks, setNavLinks] = useState(initialLinks);

  return (
    <NavigationContext.Provider value={{ navLinks, setNavLinks }}>
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};

export default NavigationContext;

import React from 'react';
import Header from './Header';
import { NavigationProvider } from '../../context/NavigationContext';
import './Layout.scss';

const Layout = ({ children }) => {
  return (
    <NavigationProvider>
      <div className="site-layout">
        <Header />
        <main className="site-layout__main">
          {children}
        </main>
      </div>
    </NavigationProvider>
  );
};

export default Layout;

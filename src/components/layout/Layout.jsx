import React from 'react';
import Header from './Header';
import './Layout.scss';

const Layout = ({ children }) => {
  return (
    <div className="site-layout">
      <Header />
      <main className="site-layout__main">
        {children}
      </main>
    </div>
  );
};

export default Layout;

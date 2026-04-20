import React from 'react';

const Layout = ({ children, className = "" }) => {
  return (
    <div className={`page-container ${className}`}>
      {children}
    </div>
  );
};

export default Layout;

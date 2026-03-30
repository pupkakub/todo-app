import React from 'react';
import Sidebar from '../Sidebar/index.jsx';
import Header from '../Header';
import { Outlet } from 'react-router-dom';

const Layout = ({ theme, toggleTheme }) => {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Header theme={theme} toggleTheme={toggleTheme} />
        {/* Outlet — це місце, де будуть рендеритись (відображатись) сторінки */}
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
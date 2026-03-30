import React from 'react';
import { NavLink } from 'react-router-dom';

const SidebarItem = ({ icon: Icon, label, count, to }) => {
  return (
    // NavLink знає, чи є він "активним" у даний момент
    <NavLink 
      to={to} 
      className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
    >
      <div className="item-content">
        <span className="item-icon">
          <Icon size={18} />
        </span>
        <span className="item-label">{label}</span>
      </div>
      {count !== undefined && <span className="item-count">{count}</span>}
    </NavLink>
  );
};

export default SidebarItem;
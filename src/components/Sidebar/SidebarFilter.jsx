import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFilter } from '../../store/slices/index.js';

const SidebarFilter = ({ icon: Icon, label, filterKey }) => {
  const dispatch = useDispatch();
  // Дізнаємось із Redux, чи активна ця "галочка" зараз
  const isActive = useSelector((state) => state.tasks.filters[filterKey]);

  return (
    <div 
      className={`sidebar-item filter-item ${isActive ? 'active' : ''}`}
      onClick={() => dispatch(toggleFilter(filterKey))}
      style={{ cursor: 'pointer' }}
    >
      <div className="item-content">
        <span className="item-icon">
          <Icon size={18} />
        </span>
        <span className="item-label">{label}</span>
      </div>
      
      {/* Твій чекбокс справа */}
      <input 
        type="checkbox" 
        checked={isActive} 
        readOnly 
        className="filter-checkbox" 
      />
    </div>
  );
};

export default SidebarFilter;
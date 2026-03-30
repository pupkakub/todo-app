import React from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Star, Clock, CheckCircle, Folder, Plus, Languages
} from 'lucide-react';
import SidebarFilter from './SidebarFilter';
import SidebarItem from './SidebarItem';
import './styles.css';
import {sidebarItems, filterItems} from './consts/sidebarItems.const'
const Sidebar = () => {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'ua' ? 'en' : 'ua';
    i18n.changeLanguage(nextLang);
  };

  return (
    <aside className="sidebar"> {/*побічний контент*/}
      <div className="sidebar-header">
        <div className="user-avatar">V</div>
        <span className="user-name">Valeria</span> {/*реєстрація та відображення першої букви імені*/}
        <button 
          onClick={toggleLanguage} 
          className="lang-toggle-btn"
          title="Change language"
        >
          <Languages size={18} color="#6b7280" />
        </button>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">
          {sidebarItems.map((item) => <SidebarItem key={item.link} to={`/tasks/${item.link}`} icon={item.icon} label={t(`sidebar.${item.link}`)}/>)}
          
        </div>

        <div className="nav-section">
          <h3 className="section-title">{t('sidebar.filters')}</h3>
          {filterItems.map((item) => 
            <SidebarFilter 
              key={item.link} 
              filterKey={item.link} 
              icon={item.icon} 
              label={t(`sidebar.${item.link}`)}/>)}
        </div>

        <div className="nav-section">
          <h3 className="section-title">{t('sidebar.my_lists')}</h3>
          <SidebarItem to="/lists/project-work" icon={Folder} label="Project Work" />
        </div>
      </nav>

      <button className="new-list-btn">
        <Plus size={18} />
        {t('sidebar.new_list')}
      </button>
    </aside>
  );
};

export default Sidebar;
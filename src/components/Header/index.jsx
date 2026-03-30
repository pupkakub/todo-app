import React from 'react';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Sun, Moon } from 'lucide-react';
import { useParams } from 'react-router-dom';

const Header = ({ theme, toggleTheme }) => {
  const { t , i18n } = useTranslation();
  const { category } = useParams(); 
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 60000);

    return () => clearInterval(timer); 
  }, []);

  const formatDate = () => {
    const options = { weekday: 'long', day: 'numeric', month: 'long' };
    return currentDate.toLocaleDateString(i18n.language === 'ua' ? 'uk-UA' : 'en-US', options);
  };

  return (
    <header className="content-header">
      <div className="header-top">
        <div className="title-group">
          <h1>{t(`sidebar.${category || 'today'}`)}</h1>
          {category !== 'all' && category !== 'trash' && (
            <p className="current-date">{formatDate()}</p>
          )}
        </div>

        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? (
            <Sun size={20} color="var(--accent-yellow)" />
          ) : (
            <Moon size={20} color="var(--primary-color)" />
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
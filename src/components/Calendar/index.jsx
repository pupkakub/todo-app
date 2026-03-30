import React from 'react';
import './styles.css';

const CalendarGrid = ({ mode, allTasks, selectedDate, onDateSelect }) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Функція генерації днів
  const getDays = () => {
    const days = [];
    const start = new Date(selectedDate);
    
    if (mode === 'week') {
      // Знаходимо понеділок поточного тижня
      const dayOfWeek = start.getDay(); // 0 (Нд) - 6 (Сб)
      const diff = start.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
      start.setDate(diff);
      
      for (let i = 0; i < 7; i++) {
        days.push(new Date(start));
        start.setDate(start.getDate() + 1);
      }
    } else {
      // Логіка для повного місяця
      start.setDate(1);
      const month = start.getMonth();
      while (start.getMonth() === month) {
        days.push(new Date(start));
        start.setDate(start.getDate() + 1);
      }
    }
    return days;
  };

  const days = getDays();

  return (
    <div className={`calendar-container ${mode}`}>
      <div className="calendar-grid">
        {days.map((day) => {
          const dateStr = day.toISOString().split('T')[0];
          const isToday = day.getTime() === today.getTime();
          const isSelected = day.toISOString().split('T')[0] === selectedDate.toISOString().split('T')[0];
          const hasTasks = allTasks.some(t => t.dueDate === dateStr && !t.isDeleted);
          const isPast = day < today;

          return (
            <div 
              key={dateStr} 
              className={`calendar-day ${isSelected ? 'selected' : ''} ${isPast ? 'past' : ''} ${isToday ? 'today' : ''}`}
              onClick={() => onDateSelect(day)}
            >
              <span className="day-name">
                {day.toLocaleDateString('uk-UA', { weekday: 'short' })}
              </span>
              <span className="day-number">{day.getDate()}</span>
              {hasTasks && <div className="task-indicator"></div>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;
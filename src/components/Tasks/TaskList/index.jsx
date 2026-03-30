import React from 'react';
import TaskItem from '../TaskItem/index.jsx';
import { Frown } from 'lucide-react';
import "./styles.css"; // Переконайся, що стилі підключені

const TaskList = ({ data, isGrouped, showDate }) => {
  // 1. Якщо даних немає (порожній масив)
  if (!data || data.length === 0) {
    return (
      <div className="placeholder-card">
        <p className="empty-message">
          No tasks found here <Frown size={20} style={{ verticalAlign: 'middle', marginLeft: '8px' }} />
        </p>
      </div>
    );
  }

  // 2. Режим групування (для Today / Tomorrow)
  if (isGrouped) {
    return (
      <div className="task-list-grouped">
        {data.map((group) => (
          <div key={group.time} className="time-block">
            <div className="time-header">
              <span className="time-badge">{group.time}</span>
              <div className="time-line"></div>
            </div>
            <div className="time-tasks">
              {group.tasks.map((task) => (
                <TaskItem 
                  key={task.id} 
                  task={task}
                  showDate={showDate} />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // 3. Звичайний режим (для всіх інших категорій)
  return (
    <div className="task-list">
      {data.map((task) => (
        <TaskItem 
          key={task.id} 
          task={task} 
          showDate = {showDate}
        />
      ))}
    </div>
  );
};

export default TaskList;
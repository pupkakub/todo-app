import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

import TaskInput from '../../components/Tasks/TaskInput/index.jsx';
import TaskList from '../../components/Tasks/TaskList/index.jsx';
import CalendarGrid from '../../components/Calendar/index.jsx';

import { useFilteredTasks } from '../../hooks/useFilteredTasks';

const GROUPED_CATEGORIES = ['today','tomorrow','week','calendar'];

const TasksPage = () => {
  const { category } = useParams();

  const allTasks = useSelector(state => state.tasks.items);
  const activeFilters = useSelector(state => state.tasks.filters);

  const [selectedDate, setSelectedDate] = useState(new Date());

  // reset date when tab changes
  useEffect(() => {
    setSelectedDate(new Date());
  }, [category]);

  const displayData = useFilteredTasks({
    tasks: allTasks,
    category,
    filters: activeFilters,
    selectedDate
  });

  const isGrouped = GROUPED_CATEGORIES.includes(category);

  return (
    <div className="tasks-page-content">

      {(category === 'week' || category === 'calendar') && (
        <CalendarGrid
          mode={category}
          allTasks={allTasks.filter(t => !t.isDeleted)}
          selectedDate={selectedDate}
          onDateSelect={setSelectedDate}
        />
      )}

      {category !== 'trash' && (
        <TaskInput
          defaultCategory={category}
          selectedDate={selectedDate}
        />
      )}

      <div className="list-container">

        {(category === 'week' || category === 'calendar') && (
          <h3 className="selected-date-title">
            {selectedDate.toLocaleDateString('uk-UA', {
              day: 'numeric',
              month: 'long'
            })}
          </h3>
        )}

        <TaskList
          data={displayData}
          isGrouped={isGrouped}
          showDate={true}
        />
      </div>
    </div>
  );
};

export default TasksPage;

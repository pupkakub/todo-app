export const normalizeDate = (date) => {
  if (!date) return null;
  const d = new Date(date);
  d.setHours(0,0,0,0);
  return d;
};

export const isSameDate = (dateStr, compareDate) => {
  if (!dateStr) return false;
  const d1 = normalizeDate(dateStr);
  const d2 = normalizeDate(compareDate);
  return d1?.getTime() === d2?.getTime();
};

export const applyCategoryFilter = (tasks, category, selectedDate) => {
  const today = normalizeDate(new Date());

  switch (category) {
    case 'trash':
      return tasks.filter(t => t.isDeleted);

    case 'today':
      return tasks.filter(t => !t.isDeleted && isSameDate(t.dueDate, today));

    case 'tomorrow': {
      const tomorrow = new Date(today);
      tomorrow.setDate(today.getDate() + 1);
      return tasks.filter(t => !t.isDeleted && isSameDate(t.dueDate, tomorrow));
    }

    case 'week':
    case 'calendar':
      return tasks.filter(
        t => !t.isDeleted && isSameDate(t.dueDate, selectedDate)
      );

    case 'important':
      return tasks.filter(t => !t.isDeleted && t.isImportant);

    case 'completed':
      return tasks.filter(t => !t.isDeleted && t.completed);

    case 'all':
    default:
      return tasks.filter(t => !t.isDeleted);
  }
};

export const applyCheckboxFilters = (tasks, filters, category) => {
  if (category === 'trash') return tasks;

  let result = [...tasks];

  if (filters.important && category !== 'important') {
    result = result.filter(t => t.isImportant);
  }

  if (filters.completed && category !== 'completed') {
    result = result.filter(t => t.completed);
  }

  if (filters.scheduled) {
    result = result.filter(t => t.dueDate);
    result.sort((a,b) => new Date(a.dueDate) - new Date(b.dueDate));
  }

  return result;
};

// ГРУПУВАННЯ

export const groupByTime = (tasks) => {
  const grouped = {};

  tasks.forEach(task => {
    const time = task.dueTime || "No Time";
    if (!grouped[time]) grouped[time] = [];
    grouped[time].push(task);
  });

  return Object.keys(grouped).sort().map(time => ({
    time,
    tasks: grouped[time]
  }));
};

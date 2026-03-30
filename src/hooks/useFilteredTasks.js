import { useMemo } from 'react';
import {
  applyCategoryFilter,
  applyCheckboxFilters,
  groupByTime
} from '../utils/taskFilters';

const GROUPED_CATEGORIES = ['today', 'tomorrow', 'week', 'calendar'];

export const useFilteredTasks = ({
  tasks,
  category,
  filters,
  selectedDate
}) => {
  return useMemo(() => {
    if (!tasks) return [];

    let result = applyCategoryFilter(
      tasks,
      category,
      selectedDate
    );

    result = applyCheckboxFilters(
      result,
      filters,
      category
    );

    const isGrouped = GROUPED_CATEGORIES.includes(category);

    return isGrouped
      ? groupByTime(result)
      : result;
  }, [tasks, category, filters, selectedDate]);
};

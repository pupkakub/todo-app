import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { addTask } from '../../../store/slices/index';
import { Calendar, Star, Clock } from 'lucide-react';
import "./styles.css";
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';

const TaskInput = ({ defaultCategory }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const getDefaultDate = (cat) => {
    if (cat === 'all') return ""; 
    const d = new Date();
    if (cat === 'tomorrow') d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  const { register, handleSubmit, reset, setValue, watch } = useForm({
    defaultValues: { 
      title: '',
      isImportant: false, 
      dueDate: getDefaultDate(defaultCategory),
      dueTime: "12:00"
    }
  });

  useEffect(() => {
    setValue('dueDate', getDefaultDate(defaultCategory));
  }, [defaultCategory, setValue]);

  const isImportantWatch = watch('isImportant');

  // 1. ВИПРАВЛЕНО: Функція тепер використовує параметр isCompleted
  const executeAddTask = (data, finalDueDate, finalDueTime, isCompleted) => {
    const newTask = {
      id: Date.now(),
      title: data.title,
      isImportant: data.isImportant,
      dueDate: finalDueDate, 
      dueTime: finalDueTime,
      completed: isCompleted, // <--- ТУТ була помилка (стояло false)
      createdAt: new Date().toISOString(),
      isDeleted: false,
    };
    
    dispatch(addTask(newTask));
    reset({
      title: '',
      isImportant: false,
      dueDate: getDefaultDate(defaultCategory),
      dueTime: "12:00"
    });
  };

  const onSubmit = (data) => {
    if (data.title.trim() === '') return;

    let finalDueDate = data.dueDate;
    let finalDueTime = data.dueTime;

    if (!finalDueDate || finalDueDate.trim() === '') {
      const autoDate = getDefaultDate(defaultCategory);
      if (autoDate) {
        finalDueDate = autoDate;
      } else {
        finalDueDate = "";
        finalDueTime = "";
      }
    }

    if (finalDueDate) {
      const selectedDateTime = new Date(`${finalDueDate}T${finalDueTime || "00:00"}`);
      const now = new Date();

      if (selectedDateTime < now) {
        toast((t_obj) => (
          <div className="custom-toast">
            <span>{t('notifications.past_date_warning')}</span>
            <div className="toast-buttons">
              <button onClick={() => {
                executeAddTask(data, finalDueDate, finalDueTime, true);
                toast.dismiss(t_obj.id);
              }}>
                {t('notifications.yes')}
              </button>
              <button onClick={() => {
                executeAddTask(data, finalDueDate, finalDueTime, false);
                toast.dismiss(t_obj.id);
              }}>
                {t('notifications.no')}
              </button>
            </div>
          </div>
        ), { 
          duration: Infinity,
          position: 'top-center'
        });
        return;
      }
    }

    executeAddTask(data, finalDueDate, finalDueTime, false);
  };

  // 2. ВИПРАВЛЕНО: Видалено зайві дужки, тепер return на своєму місці
  return (
    <form className="task-input-form" onSubmit={handleSubmit(onSubmit)}>
      <div className="input-wrapper">
        <input
          {...register('title')}
          type="text"
          placeholder="Add a task..."
          className="task-input-field"
          autoComplete="off"
        />
        
        <div className="input-actions">
          <label className="action-label">
            <Calendar size={18} />
            <input type="date" {...register('dueDate')} className="date-input-hidden" />
          </label>

          <label className="action-label">
            <Clock size={18} />
            <input type="time" {...register('dueTime')} className="date-input-hidden" />
          </label>

          <button 
            type="button" 
            className={`star-toggle ${isImportantWatch ? 'active' : ''}`}
            onClick={() => setValue('isImportant', !isImportantWatch)}
          >
            <Star 
              size={18} 
              fill={isImportantWatch ? "var(--accent-yellow, gold)" : "none"} 
              color={isImportantWatch ? "var(--accent-yellow, gold)" : "currentColor"}
            />
          </button>
        </div>
      </div>
      <button type="submit" className="add-task-btn">Add Task</button>
    </form>
  );
};

export default TaskInput;
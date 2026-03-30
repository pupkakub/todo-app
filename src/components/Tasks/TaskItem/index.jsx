import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
// ДОДАНО: Calendar та Clock в імпорт
import { 
  Trash2, Star, RotateCcw, Pencil, Check, X, Calendar, Clock 
} from 'lucide-react'; 
import { 
  deleteTask, 
  toggleComplete, 
  toggleImportant, 
  moveToTrash, 
  restoreTask, 
  editTask
} from '../../../store/slices/index';
import "./styles.css";
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const TaskItem = ({ task, showDate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: task.title,
    dueDate: task.dueDate || '',
    dueTime: task.dueTime || '12:00'
  });
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleSave = () => {
    if (editData.title.trim() === '') return;
    
    dispatch(editTask({ 
      id: task.id, 
      ...editData, // передаємо title, dueDate, dueTime
      isImportant: task.isImportant
    }));
    
    setIsEditing(false);
    toast(t('notifications.task_updated'), {
      icon: <Pencil size={18} color="#4f46e5" />,
      duration: 3000,
    });
  };

  const handleCancel = () => {
    setEditData({
      title: task.title,
      dueDate: task.dueDate || '',
      dueTime: task.dueTime || '12:00'
    });
    setIsEditing(false);
  };

  const handleRestore = () => {
    dispatch(restoreTask(task.id));
    toast(t('notifications.restored'), {
      icon: <RotateCcw size={18} color="#10b981" />,
    });
  };

  const handleDelete = () => {
    if (task.isDeleted) {
      dispatch(deleteTask(task.id)); 
      toast(t('notifications.deleted_permanently'), {
        icon: <Trash2 size={18} color="#ef4444" />,
      });
    } else {
      dispatch(moveToTrash(task.id));
      toast((t_obj) => (
        <div 
          onClick={() => {
            navigate('/tasks/trash');
            toast.dismiss(t_obj.id);
          }} 
          style={{ cursor: 'pointer', width: '100%' }}
        >
          {t('notifications.moved_to_trash')}
        </div>
      ), {
        icon: <Trash2 size={18} color="#6b7280" />,
        duration: 4000,
      });
    }
  };

  return (
    <div className={`task-item 
      ${task.completed ? 'completed' : ''} 
      ${task.isDeleted ? 'in-trash' : ''}`}>
      
      <div className="task-item-left">
        {!task.isDeleted && !isEditing && (
          <input 
            type="checkbox" 
            checked={task.completed} 
            onChange={() => dispatch(toggleComplete(task.id))}
            className="task-checkbox"
          />
        )}

        <div className="task-info">
          {isEditing ? (
            <div className="edit-mode-container">
              <input
                className="edit-input-title"
                value={editData.title}
                onChange={(e) => setEditData({...editData, title: e.target.value})}
                autoFocus
              />
              <div className="edit-inputs-row">
                <div className="edit-field">
                  <Calendar size={14} />
                  <input 
                    type="date" 
                    value={editData.dueDate}
                    onChange={(e) => setEditData({...editData, dueDate: e.target.value})}
                  />
                </div>
                <div className="edit-field">
                  <Clock size={14} />
                  <input 
                    type="time" 
                    value={editData.dueTime}
                    onChange={(e) => setEditData({...editData, dueTime: e.target.value})}
                  />
                </div>
              </div>
            </div>
          ) : (
            <>
              <span className="task-title">{task.title}</span>
              <div className="task-meta">
                {showDate && task.dueDate && (
                  <small className="task-date">
                    <Calendar size={12} style={{marginRight: '4px'}} />
                    {task.dueDate ? task.dueDate : "EMPTY"}
                  </small>
                )}
                {task.dueTime && (
                  <small className="task-time">
                    <Clock size={12} style={{marginRight: '4px', marginLeft: '8px'}} />
                    {task.dueTime}
                  </small>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="task-item-actions">
        {isEditing ? (
          <>
            <button className="action-btn save-btn" onClick={handleSave} title="Save">
              <Check size={18} color="#10b981" />
            </button>
            <button className="action-btn cancel-btn" onClick={handleCancel} title="Cancel">
              <X size={18} color="#ef4444" />
            </button>
          </>
        ) : (
          <>
            {!task.isDeleted && (
              <button 
                className="action-btn edit-btn" 
                onClick={() => setIsEditing(true)}
                title="Edit"
              >
                <Pencil size={18} />
              </button>
            )}

            {task.isDeleted ? (
              <button className="action-btn restore-btn" onClick={handleRestore} title="Restore">
                <RotateCcw size={18} />
              </button>
            ) : (
              <button className="action-btn star-btn" onClick={() => dispatch(toggleImportant(task.id))}>
                <Star 
                  size={18} 
                  color={task.isImportant ? "gold" : "gray"} 
                  fill={task.isImportant ? "gold" : "none"} 
                />
              </button>
            )}

            <button className="action-btn delete-btn" onClick={handleDelete} title="Delete">
              <Trash2 size={18} />
            </button>
          </>
        )} 
      </div>
    </div>
  );
};

export default TaskItem;
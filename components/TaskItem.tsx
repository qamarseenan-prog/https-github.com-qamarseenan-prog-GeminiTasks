import React from 'react';
import { Check, Trash2, Sparkles, ChevronDown, ChevronUp, Loader2 } from 'lucide-react';
import { Task, SubTask } from '../types';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onBreakdown: (id: string, text: string) => void;
  onToggleSubTask: (taskId: string, subTaskId: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ 
  task, 
  onToggle, 
  onDelete, 
  onBreakdown,
  onToggleSubTask
}) => {
  const hasSubtasks = task.subtasks && task.subtasks.length > 0;

  return (
    <div className={`group bg-white rounded-xl border transition-all duration-200 ${task.completed ? 'border-gray-100 bg-gray-50' : 'border-gray-200 hover:border-indigo-200 hover:shadow-md'}`}>
      
      {/* Main Task Row */}
      <div className="flex items-center p-4 gap-3">
        <button
          onClick={() => onToggle(task.id)}
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
            task.completed 
              ? 'bg-green-500 border-green-500' 
              : 'border-gray-300 hover:border-indigo-400'
          }`}
        >
          {task.completed && <Check className="w-3.5 h-3.5 text-white" />}
        </button>

        <span className={`flex-grow text-base ${task.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
          {task.text}
        </span>

        <div className="flex items-center gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
          {!task.completed && (
             <button
             onClick={() => onBreakdown(task.id, task.text)}
             disabled={task.isLoadingAI || hasSubtasks}
             className={`p-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
                hasSubtasks ? 'text-indigo-300 cursor-default' : 'text-indigo-600 hover:bg-indigo-50 bg-indigo-50/50'
             }`}
             title="Use AI to break down this task"
           >
             {task.isLoadingAI ? (
                <Loader2 className="w-4 h-4 animate-spin" />
             ) : (
                <Sparkles className="w-4 h-4" />
             )}
             <span className="hidden sm:inline">{task.isLoadingAI ? 'Thinking...' : 'Break Down'}</span>
           </button>
          )}

          <button
            onClick={() => onDelete(task.id)}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete task"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Subtasks Section */}
      {hasSubtasks && (
        <div className="bg-gray-50/50 border-t border-gray-100 px-4 py-3 rounded-b-xl animate-fadeIn">
          <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider pl-9">AI Suggested Steps</p>
          <div className="space-y-2 pl-9">
            {task.subtasks.map((sub) => (
              <div key={sub.id} className="flex items-center gap-3">
                 <button
                  onClick={() => onToggleSubTask(task.id, sub.id)}
                  className={`flex-shrink-0 w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                    sub.completed 
                      ? 'bg-indigo-500 border-indigo-500' 
                      : 'border-gray-300 hover:border-indigo-400 bg-white'
                  }`}
                >
                  {sub.completed && <Check className="w-3 h-3 text-white" />}
                </button>
                <span className={`text-sm ${sub.completed ? 'text-gray-400 line-through' : 'text-gray-600'}`}>
                  {sub.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskItem;
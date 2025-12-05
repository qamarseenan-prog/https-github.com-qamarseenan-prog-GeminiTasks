import React, { useState, useEffect, useCallback } from 'react';
import { Task, SubTask } from './types';
import TaskInput from './components/TaskInput';
import TaskItem from './components/TaskItem';
import { suggestSubtasks } from './services/geminiService';
import { Layout, CheckCircle2 } from 'lucide-react';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('gemini-tasks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('gemini-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = useCallback((text: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      subtasks: [],
      isExpanded: false,
      isLoadingAI: false,
    };
    setTasks(prev => [newTask, ...prev]);
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }, []);

  const toggleSubTask = useCallback((taskId: string, subTaskId: string) => {
     setTasks(prev => prev.map(task => {
        if (task.id !== taskId) return task;
        return {
            ...task,
            subtasks: task.subtasks.map(sub => 
                sub.id === subTaskId ? { ...sub, completed: !sub.completed } : sub
            )
        };
     }));
  }, []);

  const handleAiBreakdown = useCallback(async (id: string, text: string) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, isLoadingAI: true } : task
    ));

    const suggestions = await suggestSubtasks(text);

    setTasks(prev => prev.map(task => {
      if (task.id !== id) return task;
      
      const newSubtasks: SubTask[] = suggestions.map(str => ({
        id: crypto.randomUUID(),
        text: str,
        completed: false
      }));

      return {
        ...task,
        isLoadingAI: false,
        subtasks: newSubtasks,
        isExpanded: true
      };
    }));
  }, []);

  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-200 mb-4">
            <Layout className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Gemini Tasks</h1>
          <p className="text-gray-500 max-w-sm mx-auto">
            Organize your day. Use the <span className="text-indigo-600 font-medium">Sparkles</span> button to break down complex tasks with AI.
          </p>
        </div>

        {/* Input */}
        <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
           <TaskInput onAddTask={addTask} />
        </div>

        {/* Task Lists */}
        <div className="space-y-6">
            {/* Active Tasks */}
            {activeTasks.length > 0 && (
                <div className="space-y-3">
                    <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider pl-1">To Do</h2>
                    <div className="space-y-3">
                    {activeTasks.map(task => (
                        <TaskItem
                        key={task.id}
                        task={task}
                        onToggle={toggleTask}
                        onDelete={deleteTask}
                        onBreakdown={handleAiBreakdown}
                        onToggleSubTask={toggleSubTask}
                        />
                    ))}
                    </div>
                </div>
            )}

            {/* Empty State */}
            {tasks.length === 0 && (
                <div className="text-center py-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                        <CheckCircle2 className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900">All caught up!</h3>
                    <p className="text-gray-500 mt-1">You have no tasks on your list.</p>
                </div>
            )}

            {/* Completed Tasks */}
            {completedTasks.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-gray-200 border-dashed">
                    <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider pl-1">Completed</h2>
                    <div className="space-y-3 opacity-75 hover:opacity-100 transition-opacity">
                    {completedTasks.map(task => (
                        <TaskItem
                        key={task.id}
                        task={task}
                        onToggle={toggleTask}
                        onDelete={deleteTask}
                        onBreakdown={handleAiBreakdown}
                        onToggleSubTask={toggleSubTask}
                        />
                    ))}
                    </div>
                </div>
            )}
        </div>

        <div className="text-center pt-8 text-xs text-gray-400">
             Powered by Google Gemini 2.5 Flash
        </div>

      </div>
    </div>
  );
};

export default App;
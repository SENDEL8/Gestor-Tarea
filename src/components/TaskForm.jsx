import React, { useState } from 'react';

// Iconos SVG en línea (reemplazan a lucide-react)
const FileTextIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line>
        <line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline>
    </svg>
);
const UsersIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>
);


const TaskForm = ({ onSubmit, onCancel, users, task }) => {
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [assignees, setAssignees] = useState(task?.assignees || []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
        const formData = { title, description, assignees };
        if (task) {
            onSubmit(task.id, formData);
        } else {
            onSubmit(formData);
        }
    }
  };

  const handleAssigneeChange = (userId) => {
    setAssignees(prev => 
      prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="taskTitle" className="flex items-center gap-2 text-sm font-medium text-gray-700"><FileTextIcon />Título</label>
        <input
          type="text"
          id="taskTitle"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          required
          autoFocus
        />
      </div>
      <div>
        <label htmlFor="taskDescription" className="flex items-center gap-2 text-sm font-medium text-gray-700"><FileTextIcon />Descripción</label>
        <textarea
          id="taskDescription"
          rows="4"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          placeholder="Añade más detalles sobre la tarea..."
        />
      </div>
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700"><UsersIcon />Responsables</label>
        <div className="mt-2 space-y-2 max-h-40 overflow-y-auto border border-gray-200 rounded-md p-2 custom-scrollbar">
          {users.map(user => (
            <div key={user.id} className="flex items-center">
              <input
                id={`user-${user.id}`}
                type="checkbox"
                checked={assignees.includes(user.id)}
                onChange={() => handleAssigneeChange(user.id)}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor={`user-${user.id}`} className="ml-3 text-sm text-gray-700">{user.name}</label>
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-4">
        <button type="button" onClick={onCancel} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300">Cancelar</button>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">{task ? 'Guardar Cambios' : 'Crear Tarea'}</button>
      </div>
    </form>
  );
};

export default TaskForm;

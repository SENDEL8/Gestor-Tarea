import React, { useState, useMemo } from 'react';
import { nanoid } from 'nanoid';

// Componentes
import Header from './components/Header';
import Footer from './components/Footer';
import ProjectList from './components/ProjectList';
import KanbanBoard from './components/KanbanBoard';
import Modal from './components/Modal';
import ProjectForm from './components/ProjectForm';
import TaskForm from './components/TaskForm';

// Datos iniciales (Asegúrate de tener este archivo en src/data/initialData.js)
import { initialProjects, initialTasks, initialUsers } from './data/initialData';

export default function App() {
  // --- ESTADO ---
  const [view, setView] = useState('projectsList'); // 'projectsList' o 'kanbanBoard'
  const [projects, setProjects] = useState(initialProjects);
  const [tasks, setTasks] = useState(initialTasks);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [modal, setModal] = useState({ isOpen: false, type: null, data: null });

  // --- ESTADO DERIVADO ---
  const selectedProject = useMemo(() => projects.find(p => p.id === selectedProjectId), [projects, selectedProjectId]);

  // --- MANEJADORES DE EVENTOS ---
  const handleProjectSelect = (projectId) => {
    setSelectedProjectId(projectId);
    setView('kanbanBoard');
  };

  const handleBackToProjects = () => {
    setView('projectsList');
    setSelectedProjectId(null);
  };

  const handleTaskMove = (taskId, newColumnId) => {
    setTasks(prevTasks => ({
      ...prevTasks,
      [taskId]: { ...prevTasks[taskId], columnId: newColumnId }
    }));
  };

  const handleOpenModal = (type, data = null) => {
    setModal({ isOpen: true, type, data });
  };

  const handleCloseModal = () => {
    setModal({ isOpen: false, type: null, data: null });
  };

  const handleCreateProject = (projectName) => {
    const newProject = {
      id: `proj-${nanoid()}`,
      name: projectName,
      columns: [
        { id: `col-${nanoid()}`, title: 'Pendiente' },
        { id: `col-${nanoid()}`, title: 'En Proceso' },
        { id: `col-${nanoid()}`, title: 'Completado' },
      ],
    };
    setProjects(prev => [...prev, newProject]);
    handleCloseModal();
  };

  const handleCreateTask = (formData) => {
    const newTaskId = `task-${nanoid()}`;
    const newTask = {
      id: newTaskId,
      projectId: selectedProjectId,
      columnId: modal.data.columnId,
      ...formData,
    };
    setTasks(prev => ({ ...prev, [newTaskId]: newTask }));
    handleCloseModal();
  };

  const handleUpdateTask = (taskId, updatedData) => {
    setTasks(prev => ({
      ...prev,
      [taskId]: { ...prev[taskId], ...updatedData }
    }));
    handleCloseModal();
  }

  // --- RENDERIZADO DEL MODAL ---
  const renderModalContent = () => {
    const { type, data } = modal;
    switch (type) {
      case 'newProject':
        return <ProjectForm onSubmit={handleCreateProject} onCancel={handleCloseModal} />;
      case 'newTask':
        return <TaskForm onSubmit={handleCreateTask} onCancel={handleCloseModal} users={initialUsers} />;
      case 'taskDetails':
        return <TaskForm task={data} onSubmit={handleUpdateTask} onCancel={handleCloseModal} users={initialUsers} />;
      default:
        return null;
    }
  };
  
  const getModalTitle = () => {
      switch (modal.type) {
          case 'newProject': return 'Crear Nuevo Proyecto';
          case 'newTask': return 'Crear Nueva Tarea';
          case 'taskDetails': return 'Detalles de la Tarea';
          default: return '';
      }
  }

  // --- RENDERIZADO PRINCIPAL ---
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
      <Header 
        onNewProjectClick={() => handleOpenModal('newProject')}
        onBackToProjects={handleBackToProjects}
        currentView={view}
      />
      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8 flex flex-col">
        {view === 'projectsList' && (
          <ProjectList projects={projects} onProjectSelect={handleProjectSelect} />
        )}
        {view === 'kanbanBoard' && selectedProject && (
          <>
            <h2 className="text-3xl font-bold text-gray-800 mb-6 flex-shrink-0">{selectedProject.name}</h2>
            <div className="flex-grow h-[calc(100vh-250px)]">
              <KanbanBoard
                project={selectedProject}
                tasks={tasks}
                onTaskMove={handleTaskMove}
                onNewTaskClick={(columnId) => handleOpenModal('newTask', { columnId })}
                onTaskClick={(task) => handleOpenModal('taskDetails', task)}
              />
            </div>
          </>
        )}
      </main>
      <Footer />
      <Modal isOpen={modal.isOpen} onClose={handleCloseModal} title={getModalTitle()}>
        {renderModalContent()}
      </Modal>
    </div>
  );
}

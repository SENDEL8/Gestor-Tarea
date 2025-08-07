import React from 'react';
import { useKanbanState } from './hooks/useKanbanState';
import { useModal } from './hooks/useModal';

// Componentes
import Header from './components/Header';
import Footer from './components/Footer';
import ProjectList from './components/ProjectList';
import KanbanBoard from './components/KanbanBoard';
import Modal from './components/Modal';
import ProjectForm from './components/ProjectForm';
import TaskForm from './components/TaskForm';

// Datos (solo para los usuarios, ya que los hooks manejan el resto)
import { initialUsers } from './data/initialData';

export default function App() {
  const {
    projects,
    tasks,
    selectedProject,
    handleProjectSelect,
    handleBackToProjects,
    handleTaskMove,
    handleCreateProject,
    handleCreateTask,
    handleUpdateTask,
  } = useKanbanState();

  const { modal, openModal, closeModal } = useModal();
  
  const view = selectedProject ? 'kanbanBoard' : 'projectsList';

  // --- RENDERIZADO DEL MODAL ---
  const renderModalContent = () => {
    const { type, data } = modal;
    switch (type) {
      case 'newProject':
        return <ProjectForm onSubmit={(name) => { handleCreateProject(name); closeModal(); }} onCancel={closeModal} />;
      case 'newTask':
        return <TaskForm onSubmit={(formData) => { handleCreateTask(formData, data.columnId); closeModal(); }} onCancel={closeModal} users={initialUsers} />;
      case 'taskDetails':
        return <TaskForm task={data} onSubmit={(id, formData) => { handleUpdateTask(id, formData); closeModal(); }} onCancel={closeModal} users={initialUsers} />;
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
        onNewProjectClick={() => openModal('newProject')}
        onBackToProjects={handleBackToProjects}
        currentView={view}
      />
      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8 flex flex-col">
        {view === 'projectsList' ? (
          <ProjectList projects={projects} onProjectSelect={handleProjectSelect} />
        ) : (
          <>
            <h2 className="text-3xl font-bold text-gray-800 mb-6 flex-shrink-0">{selectedProject.name}</h2>
            <div className="flex-grow h-[calc(100vh-250px)]">
              <KanbanBoard
                project={selectedProject}
                tasks={tasks}
                onTaskMove={handleTaskMove}
                onNewTaskClick={(columnId) => openModal('newTask', { columnId })}
                onTaskClick={(task) => openModal('taskDetails', task)}
              />
            </div>
          </>
        )}
      </main>
      <Footer />
      <Modal isOpen={modal.isOpen} onClose={closeModal} title={getModalTitle()}>
        {renderModalContent()}
      </Modal>
    </div>
  );
}

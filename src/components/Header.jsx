import React from 'react';

const Header = ({ onNewProjectClick, onBackToProjects, currentView }) => (
  <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg sticky top-0 z-20 p-3">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
      <div className="flex items-center gap-3">
        <div className="bg-white p-1 rounded-full m-2">
          <img src="../../public/img/logo.png" alt="" />
        </div>
        <div>
          <h1 className="text-xl font-bold">KanbanFlow</h1>
          <p className="text-xs opacity-80">Organiza tus tareas como un profesional</p>
        </div>
      </div>
      {currentView === 'projectsList' ? (
        <button onClick={onNewProjectClick} className="flex items-center gap-2 bg-white text-blue-600 font-semibold py-2 px-4 rounded-md hover:bg-gray-100 transition-all  transform hover:scale-105 shadow-md">
          <span>Crear Nuevo Proyecto</span>
        </button>
      ) : (
        <button onClick={onBackToProjects} className="bg-white text-blue-600 font-semibold py-2 px-4 rounded-md hover:bg-gray-100 transition-all duration-300">
          &larr; Volver a Proyectos
        </button>
      )}
    </div>
  </header>
);

export default Header;

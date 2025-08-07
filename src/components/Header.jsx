import React from 'react';

// Se define el ícono "Plus" como un componente SVG aquí mismo
const PlusIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const Header = ({ onNewProjectClick, onBackToProjects, currentView }) => (
  <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg sticky top-0 z-20">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
      <div className="flex items-center gap-3">
        <div className="bg-white p-1 rounded-md">
          <svg className="h-6 w-6 text-blue-600" viewBox="0 0 24 24" fill="currentColor"><path d="M19 2H5C3.34 2 2 3.34 2 5V19C2 20.66 3.34 22 5 22H19C20.66 22 22 20.66 22 19V5C22 3.34 20.66 2 19 2ZM8 18H6V10H8V18ZM13 18H11V7H13V18ZM18 18H16V13H18V18Z" /></svg>
        </div>
        <div>
          <h1 className="text-xl font-bold">KanbanFlow</h1>
          <p className="text-xs opacity-80">Organiza tus tareas como un profesional</p>
        </div>
      </div>
      {currentView === 'projectsList' ? (
        <button onClick={onNewProjectClick} className="flex items-center gap-2 bg-white text-blue-600 font-semibold py-2 px-4 rounded-md hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-md">
          {/* Ahora se usa el componente PlusIcon que definimos arriba */}
          <PlusIcon />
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

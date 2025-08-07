import React from 'react';

const ProjectList = ({ projects, onProjectSelect }) => (
  <div className="space-y-4">
    <h2 className="text-3xl font-bold text-gray-800">Mis Proyectos</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map(project => (
        <div 
          key={project.id} 
          onClick={() => onProjectSelect(project.id)}
          className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer border border-gray-200"
        >
          <h3 className="text-xl font-semibold text-gray-900">{project.name}</h3>
          <p className="text-gray-500 mt-2">{project.columns.length} columnas</p>
        </div>
      ))}
    </div>
  </div>
);

export default ProjectList;

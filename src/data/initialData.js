// En una aplicación real, esto vendría de una API.
export const initialUsers = [
  { id: 'user-1', name: 'Ana García' },
  { id: 'user-2', name: 'Juan Pérez' },
  { id: 'user-3', name: 'Sofía López' },
  { id: 'user-4', name: 'Carlos Martínez' },
];

export const initialProjects = [
  {
    id: 'proj-1',
    name: 'Mi Tablero Principal',
    columns: [
      { id: 'col-1', title: 'Pendiente' },
      { id: 'col-2', title: 'En Proceso' },
      { id: 'col-3', title: 'Completado' },
    ],
  },
  {
    id: 'proj-2',
    name: 'Lanzamiento Nuevo Producto',
    columns: [
      { id: 'col-4', title: 'Backlog' },
      { id: 'col-5', title: 'Diseño' },
      { id: 'col-6', title: 'Desarrollo' },
      { id: 'col-7', title: 'Pruebas' },
    ],
  },
];

export const initialTasks = {
  'task-1': { id: 'task-1', projectId: 'proj-1', columnId: 'col-1', title: 'Revisar correos importantes', description: 'Revisar y responder todos los correos de alta prioridad.', assignees: ['user-1'] },
  'task-2': { id: 'task-2', projectId: 'proj-1', columnId: 'col-1', title: 'Llamar al proveedor de internet', description: 'Consultar sobre la nueva oferta de fibra óptica.', assignees: [] },
  'task-3': { id: 'task-3', projectId: 'proj-1', columnId: 'col-2', title: 'Hacer el reporte semanal', description: 'Compilar los datos de ventas y progreso de la semana.', assignees: ['user-2', 'user-3'] },
  'task-4': { id: 'task-4', projectId: 'proj-1', columnId: 'col-2', title: 'Planificar reunión de equipo', description: 'Definir agenda y enviar invitaciones para la reunión del lunes.', assignees: ['user-1'] },
  'task-5': { id: 'task-5', projectId: 'proj-2', columnId: 'col-4', title: 'Definir MVP', description: 'Listar las características mínimas para el lanzamiento inicial.', assignees: ['user-4'] },
};

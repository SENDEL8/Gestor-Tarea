# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



# Kanban App - Gestión de Tareas

Aplicación frontend estilo **Kanban** (similar a Trello o Jira) desarrollada con **React** y **Vite**, que permite gestionar proyectos y tareas con arrastrar y soltar (**drag and drop**) usando [Dnd Kit](https://dndkit.com/).  
Todos los datos se manejan de forma **local** en el estado de la aplicación.

---

## Características

- **Vista de Proyectos**: Lista todos los proyectos y permite crear nuevos mediante un formulario/modal.
- **Vista de Tablero (Kanban)**: Muestra columnas que representan estados de las tareas.
- **Columnas Dinámicas**: El usuario puede definir los estados (Pendiente, En Proceso, Completado, etc.).
- **Tareas como Tarjetas**: Cada tarjeta contiene título, descripción y responsables.
- **Drag and Drop**: Mueve tareas entre columnas de forma interactiva usando `dnd-kit`.
- **Custom Hooks**: Manejo de estado complejo para proyectos y tareas.
- **Tailwind CSS**: Estilos rápidos y responsivos.
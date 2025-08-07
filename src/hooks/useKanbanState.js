import { useState, useMemo } from 'react';
import { nanoid } from 'nanoid';
import { initialProjects, initialTasks } from '../data/initialData';

export const useKanbanState = () => {
    const [projects, setProjects] = useState(initialProjects);
    const [tasks, setTasks] = useState(initialTasks);
    const [selectedProjectId, setSelectedProjectId] = useState(null);

    const selectedProject = useMemo(() => projects.find(p => p.id === selectedProjectId), [projects, selectedProjectId]);

    const handleProjectSelect = (projectId) => {
        setSelectedProjectId(projectId);
    };

    const handleBackToProjects = () => {
        setSelectedProjectId(null);
    };

    const handleTaskMove = (taskId, newColumnId) => {
        setTasks(prevTasks => ({
            ...prevTasks,
            [taskId]: { ...prevTasks[taskId], columnId: newColumnId }
        }));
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
    };

    const handleCreateTask = (formData, columnId) => {
        const newTaskId = `task-${nanoid()}`;
        const newTask = {
            id: newTaskId,
            projectId: selectedProjectId,
            columnId: columnId,
            ...formData,
        };
        setTasks(prev => ({ ...prev, [newTaskId]: newTask }));
    };

    const handleUpdateTask = (taskId, updatedData) => {
        setTasks(prev => ({
            ...prev,
            [taskId]: { ...prev[taskId], ...updatedData }
        }));
    };

    return {
        projects,
        tasks,
        selectedProject,
        handleProjectSelect,
        handleBackToProjects,
        handleTaskMove,
        handleCreateProject,
        handleCreateTask,
        handleUpdateTask,
    };
};

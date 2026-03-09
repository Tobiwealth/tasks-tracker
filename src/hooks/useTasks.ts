import { useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import { Task } from '../types/task';

const TASKS_STORAGE_KEY = 'task_tracker_tasks';

export const useTasks = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {
        try {
            let storedTasks: string | null = null;
            storedTasks = await SecureStore.getItemAsync(TASKS_STORAGE_KEY);
            if (storedTasks) {
                setTasks(JSON.parse(storedTasks));
            }
        } catch (e) {
            console.error('Failed to load tasks', e);
        } finally {
            setIsReady(true);
        }
    };

    const saveTasks = async (newTasks: Task[]) => {
        try {
            const jsonValue = JSON.stringify(newTasks);
            await SecureStore.setItemAsync(TASKS_STORAGE_KEY, jsonValue);
            setTasks(newTasks);
        } catch (e) {
            console.error('Failed to save tasks', e);
        }
    };

    const addTask = (title: string) => {
        const trimmedTitle = title.trim();
        if (!trimmedTitle) return;

        const newTask: Task = {
            id: Date.now().toString(),
            title: trimmedTitle,
            completed: false,
            createdAt: Date.now(),
        };

        saveTasks([newTask, ...tasks]);
    };

    const toggleTask = (taskId: string) => {
        const updatedTasks = tasks.map(t =>
            t.id === taskId ? { ...t, completed: !t.completed } : t
        );
        saveTasks(updatedTasks);
    };

    const deleteTask = (taskId: string) => {
        const updatedTasks = tasks.filter(t => t.id !== taskId);
        saveTasks(updatedTasks);
    };

    return {
        tasks,
        isReady,
        addTask,
        toggleTask,
        deleteTask,
    };
};

import React, { useState, useMemo } from 'react';
import { View, StyleSheet, FlatList, Text, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { useTasks } from '../hooks/useTasks';
import { TaskInput } from '../components/TaskInput';
import { TaskItem } from '../components/TaskItem';
import { FilterBar } from '../components/FilterBar';
import { FilterType } from '../types/task';
import {
  SafeAreaView,
} from 'react-native-safe-area-context';

export default function MainScreen() {
    const { tasks, isReady, addTask, toggleTask, deleteTask } = useTasks();
    const [filter, setFilter] = useState<FilterType>('All');

    const filteredTasks = useMemo(() => {
        switch (filter) {
            case 'Active':
                return tasks.filter(t => !t.completed);
            case 'Completed':
                return tasks.filter(t => t.completed);
            case 'All':
            default:
                return tasks;
        }
    }, [tasks, filter]);

    if (!isReady) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#007AFF" />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                style={styles.keyboardView}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <View style={styles.container}>
                    <TaskInput onAddTask={addTask} />

                    <FilterBar currentFilter={filter} onFilterChange={setFilter} />

                    {filteredTasks.length === 0 ? (
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyText}>
                                {filter === 'All'
                                    ? 'No tasks yet. Add one above!'
                                    : `No ${filter.toLowerCase()} tasks found.`}
                            </Text>
                        </View>
                    ) : (
                        <FlatList
                            data={filteredTasks}
                            keyExtractor={item => item.id}
                            renderItem={({ item }) => (
                                <TaskItem
                                    task={item}
                                    onToggle={toggleTask}
                                    onDelete={deleteTask}
                                />
                            )}
                            contentContainerStyle={styles.listContent}
                            showsVerticalScrollIndicator={false}
                        />
                    )}
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    keyboardView: {
        flex: 1,
    },
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    listContent: {
        paddingBottom: 20,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 16,
        color: '#999',
        textAlign: 'center',
    },
});

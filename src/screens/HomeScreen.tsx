import React, {
    useState,
    useEffect,
} from "react";

import {
    View,
    Text,
    FlatList,
} from "react-native";

import TodoInput from "../components/TodoInput";
import TodoItem from "../components/TodoItem";

import {
    saveTasks,
    loadTasks,
} from "../utils/storage";
import { globalStyles } from "../styles/globalStyles";


type Todo = {
    id: string;
    text: string;
    completed: boolean;
};

export default function HomeScreen() {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState<Todo[]>([]);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editText, setEditText] = useState("");

    useEffect(() => {
        async function fetchTask() {
            const storedTasks = await loadTasks();

            setTasks(storedTasks);
        }
        fetchTask();
    }, []);

    useEffect(() => {
        saveTasks(tasks);
    }, [tasks]);

    function addTask() {
        if (task.trim() === "") return;

        const newTask = {
            id: Date.now().toString(),
            text: task,
            completed: false,
        };

        setTasks([...tasks, newTask]);
        setTask("");
    }

    function deleteTask(id: string) {
        const updatedTasks =
            tasks.filter(task => task.id !== id);
        setTasks(updatedTasks);
    }

    function toggleComplete(id: string) {
        const updateTasks =
            tasks.map(task => task.id === id ? { ...task, completed: !task.completed, } : task);
        setTasks(updateTasks);
    }

    function updateTask(id: string) {

        const updatedTasks =
            tasks.map(task =>
                task.id === id
                    ? {
                        ...task,
                        text: editText,
                    }
                    : task
            );

        setTasks(updatedTasks);

        setEditingId(null);

        setEditText("");
    }

    return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.heading}>
                Todo App
            </Text>

            <TodoInput
                task={task}
                setTask={setTask}
                addTask={addTask}
            />

            <FlatList
                data={tasks}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TodoItem
                        item={item}
                        deleteTask={deleteTask}
                        toggleComplete={toggleComplete}
                        editingId={editingId}
                        setEditingId={setEditingId}
                        editText={editText}
                        setEditText={setEditText}
                        updateTask={updateTask}
                    />
                )}
            />
        </View>
    );
}
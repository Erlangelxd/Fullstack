import { useEffect, useState } from "react";
import { getAllTasks } from "../api/tasks.api";

export function TasksList() {
    useEffect(() => {
        async function loadTasks() {
            const res = await getAllTasks(); // Muestra en consola la respuesta de la API
            console.log(res);   
        }
        loadTasks();
    }, []);
    return <div><h1>Tasks List</h1></div>;
}
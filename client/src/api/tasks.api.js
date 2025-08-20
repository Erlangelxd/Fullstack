// import axios from 'axios';
// export const getTasks = async () => {
//     return axios.get("https://jsonplaceholder.typicode.com/todos/1")
// }
// console.log(getTasks());
import axios from 'axios';
export const getAllTasks = async () => {
    return axios.get("http://localhost:8000/tareas/api/v1/tareas/");
}

// Ejemplo de uso:
// getTasks().then(res => {
//      console.log(res.data); // Muestra el objeto recibido
// });
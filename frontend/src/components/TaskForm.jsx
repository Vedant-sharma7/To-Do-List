import { useState } from "react";
import API from "../services/api";


function TaskForm({ fetchTasks }) {


    const [task, setTask] = useState({
        title: "",
        description: "",
        priority: "Medium"
    });



    const handleChange = (e) => {

        setTask({
            ...task,
            [e.target.name]: e.target.value
        });

    };



    const addTask = async (e) => {

        e.preventDefault();


        if (!task.title.trim()) {
            alert("Task title cannot be empty");
            return;
        }


        await API.post("/", task);


        setTask({
            title: "",
            description: "",
            priority: "Medium"
        });


        fetchTasks();

    };



    return (

        <form onSubmit={addTask}>

            <input
                type="text"
                name="title"
                placeholder="Task title"
                value={task.title}
                onChange={handleChange}
            />


            <textarea
                name="description"
                placeholder="Description"
                value={task.description}
                onChange={handleChange}
            />


            <select
                name="priority"
                value={task.priority}
                onChange={handleChange}
            >

                <option value="Low">
                    Low
                </option>

                <option value="Medium">
                    Medium
                </option>

                <option value="High">
                    High
                </option>

            </select>


            <button>
                Add Task
            </button>


        </form>

    );

}


export default TaskForm;
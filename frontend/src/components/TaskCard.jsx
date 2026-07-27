import { useState } from "react";
import API from "../services/api";


function TaskCard({ task, fetchTasks }) {


    const [editing, setEditing] = useState(false);


    const [updatedTask, setUpdatedTask] = useState({
        title: task.title,
        description: task.description,
        priority: task.priority
    });



    const deleteTask = async () => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );


        if (!confirmDelete) {
            return;
        }


        await API.delete(`/${task._id}`);

        fetchTasks();

    };



    const toggleStatus = async () => {

        await API.patch(`/${task._id}/status`);

        fetchTasks();

    };



    const handleChange = (e) => {

        setUpdatedTask({
            ...updatedTask,
            [e.target.name]: e.target.value
        });

    };



    const saveEdit = async () => {


        await API.patch(
            `/${task._id}`,
            updatedTask
        );


        setEditing(false);

        fetchTasks();

    };




    return (

        <div className="task-card">


            {
                editing ? (

                    <>

                        <input
                            name="title"
                            value={updatedTask.title}
                            onChange={handleChange}
                        />


                        <textarea
                            name="description"
                            value={updatedTask.description}
                            onChange={handleChange}
                        />


                        <select
                            name="priority"
                            value={updatedTask.priority}
                            onChange={handleChange}
                        >

                            <option>
                                Low
                            </option>

                            <option>
                                Medium
                            </option>

                            <option>
                                High
                            </option>

                        </select>


                        <button onClick={saveEdit}>
                            Save
                        </button>


                    </>


                ) : (

                    <>


                        <h3>
                            {task.title}
                        </h3>


                        <p>
                            {task.description}
                        </p>


                        <p>
                            Status: {task.status}
                        </p>


                        <p>
                            Priority: {task.priority}
                        </p>


                        <button onClick={() => setEditing(true)}>
                            Edit
                        </button>


                        <button onClick={toggleStatus}>
                            Change Status
                        </button>


                        <button onClick={deleteTask}>
                            Delete
                        </button>


                    </>

                )
            }



        </div>

    );
}


export default TaskCard;
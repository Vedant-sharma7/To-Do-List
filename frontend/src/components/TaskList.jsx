import TaskCard from "./TaskCard";

function TaskList({ tasks, fetchTasks }) {

    if (tasks.length === 0) {
        return (
            <h3>
                No tasks available. Add your first task!
            </h3>
        );
    }


    return (
        <div>
            {
                tasks.map(task => (
                    <TaskCard
                        key={task._id}
                        task={task}
                        fetchTasks={fetchTasks}
                    />
                ))
            }
        </div>
    );
}


export default TaskList;
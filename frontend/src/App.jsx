import { useEffect, useState } from "react";
import API from "./services/api";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";


function App() {


  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("newest");

  let filteredTasks = tasks
    .filter(task =>
      task.title
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .filter(task => {

      if (filter === "All") return true;

      return task.status === filter;

    })
    .sort((a, b) => {

      if (sort === "newest") {
        return new Date(b.createdDate) - new Date(a.createdDate);
      }

      return new Date(a.createdDate) - new Date(b.createdDate);

    });


  const pendingTasks = tasks.filter(
    task => task.status === "Pending"
  ).length;


  const completedTasks = tasks.filter(
    task => task.status === "Completed"
  ).length;



  const fetchTasks = async () => {

    const res = await API.get("/");

    setTasks(res.data.data);

  };


  useEffect(() => {

    fetchTasks();

  }, []);



  return (

    <div className="container">

      <h1>
        My Todo App
      </h1>


      <div className="stats">

        <h3>
          Pending Tasks: {pendingTasks}
        </h3>


        <h3>
          Completed Tasks: {completedTasks}
        </h3>

      </div>


      <TaskForm
        fetchTasks={fetchTasks}
      />


      <div className="controls">

        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />


        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >

          <option value="All">
            All
          </option>

          <option value="Pending">
            Pending
          </option>

          <option value="Completed">
            Completed
          </option>

        </select>



        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >

          <option value="newest">
            Newest
          </option>

          <option value="oldest">
            Oldest
          </option>

        </select>


      </div>


      <TaskList
        tasks={filteredTasks}
        fetchTasks={fetchTasks}
      />


    </div>

  );

}


export default App;


import { useEffect, useState } from "react";
import API from "../services/api";

import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import Taskfrom from "../components/Taskform";

import { toast } from "react-toastify";

function Dashboard() {

  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingTask, setEditingTask] = useState(null);

  // =====================
  // FETCH TASKS
  // =====================

  const fetchTasks = async () => {
    try {

      const res = await API.get("/tasks");

      setTasks(res.data.tasks);

    } catch (error) {

      toast.error("Unable to fetch tasks");

    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // =====================
  // ADD TASK
  // =====================

  const addTask = async (taskData) => {

    try {

      await API.post(
        "/tasks",
        taskData
      );

      toast.success("Task Added");

      fetchTasks();

    } catch (error) {

      toast.error("Failed To Add Task");

    }
  };

  // =====================
  // UPDATE TASK
  // =====================

//   const updateTask = async (
//     id,
//     taskData
//   ) => {

//     try {

//       await API.put(
//         `/tasks/${id}`,
//         taskData
//       );

//       toast.success(
//         "Task Updated"
//       );

//       setEditingTask(null);

//       fetchTasks();

//     } catch (error) {

//       toast.error(
//         "Update Failed"
//       );

//     }
//   };
const updateTask = async (id, taskData) => {
  try {

    console.log("Sending Update");
    console.log(id);
    console.log(taskData);

    const res = await API.put(
      `/tasks/${id}`,
      taskData
    );

    console.log("SUCCESS", res.data);

    toast.success("Task Updated");

    setEditingTask(null);

    fetchTasks();

  } catch (error) {

    console.log("ERROR", error.response?.data);
    console.log("STATUS", error.response?.status);

    toast.error("Update Failed");
  }
};
useEffect(() => {
    console.log("Editing:", editingTask);
}, [editingTask]);
  // =====================
  // DELETE TASK
  // =====================

  const deleteTask = async (
    id
  ) => {

    const confirmDelete =
      window.confirm(
        "Delete this task?"
      );

    if (!confirmDelete) return;

    try {

      await API.delete(
        `/tasks/${id}`
      );

      toast.success(
        "Task Deleted"
      );

      fetchTasks();

    } catch (error) {

      toast.error(
        "Delete Failed"
      );

    }
  };

  // =====================
  // TOGGLE STATUS
  // =====================

  const toggleTask = async (
    id
  ) => {

    try {

      await API.patch(
        `/tasks/${id}/toggle`
      );

      fetchTasks();

    } catch (error) {

      toast.error(
        "Unable To Update Status"
      );

    }
  };

  // =====================
  // FILTER TASKS
  // =====================

  const filteredTasks =
    tasks.filter((task) => {

      const searchMatch =
        task.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const filterMatch =
        filter === "All" ||
        task.status === filter;

      return (
        searchMatch &&
        filterMatch
      );
    });

  // =====================
  // STATS
  // =====================

  const totalTasks =
    tasks.length;

  const completedTasks =
    tasks.filter(
      (task) =>
        task.status ===
        "Completed"
    ).length;

  const pendingTasks =
    tasks.filter(
      (task) =>
        task.status ===
        "Pending"
    ).length;

  return (
    <>
      <Navbar />

      <div className="container py-4">

        {/* ======================
            DASHBOARD HEADER
        ====================== */}

        <div className="d-flex justify-content-between align-items-center mb-4">

          <div>
            <h2 className="fw-bold">
              Task Dashboard
            </h2>

            <p className="text-muted">
              Manage all your tasks efficiently
            </p>
          </div>

        </div>

        {/* ======================
            STATS CARDS
        ====================== */}

        <div className="row g-4 mb-4">

          <div className="col-md-4">

            <div className="card shadow border-0">

              <div className="card-body">

                <h6 className="text-muted">
                  Total Tasks
                </h6>

                <h2>
                  {totalTasks}
                </h2>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow border-0">

              <div className="card-body">

                <h6 className="text-muted">
                  Completed
                </h6>

                <h2 className="text-success">
                  {completedTasks}
                </h2>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow border-0">

              <div className="card-body">

                <h6 className="text-muted">
                  Pending
                </h6>

                <h2 className="text-warning">
                  {pendingTasks}
                </h2>

              </div>

            </div>

          </div>

        </div>

        {/* ======================
            SEARCH + FILTER
        ====================== */}

        <div className="card shadow border-0 mb-4">

          <div className="card-body">

            <div className="row">

              <div className="col-md-8">

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search task..."
                  value={search}
                  onChange={(e) =>
                    setSearch(
                      e.target.value
                    )
                  }
                />

              </div>

              <div className="col-md-4">

                <select
                  className="form-select"
                  value={filter}
                  onChange={(e) =>
                    setFilter(
                      e.target.value
                    )
                  }
                >

                  <option>
                    All
                  </option>

                  <option>
                    Pending
                  </option>

                  <option>
                    Completed
                  </option>

                </select>

              </div>

            </div>

          </div>

        </div>

        {/* ======================
            TASK FORM
        ====================== */}

        <TaskForm
         key={editingTask?._id || "new"}
          onAddTask={addTask}
          onUpdateTask={
            updateTask
          }
          editingTask={
            editingTask
          }
        />

        {/* ======================
            TASK LIST
        ====================== */}

        <div className="row mt-4">

          {filteredTasks.length >
          0 ? (

            filteredTasks.map(
              (task) => (

                <TaskCard
                  key={task._id}
                  task={task}
                  onDelete={
                    deleteTask
                  }
                  onToggle={
                    toggleTask
                  }
                  onEdit={
                    setEditingTask
                  }
                />

              )
            )

          ) : (

            <div className="text-center mt-5">

              <h4>
                No Tasks Found
              </h4>

              <p className="text-muted">
                Add a task to get
                started
              </p>

            </div>

          )}

        </div>

      </div>
    </>
  );
}

export default Dashboard;

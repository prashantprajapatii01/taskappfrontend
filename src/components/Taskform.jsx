import { useEffect, useState } from "react";

function TaskForm({
  onAddTask,
  onUpdateTask,
  editingTask
}) {

  const [title,setTitle] = useState("");
  const [description,setDescription] = useState("");

  useEffect(()=>{

    if(editingTask){
      setTitle(editingTask.title);
      setDescription(editingTask.description);
    }

  },[editingTask]);


const handleSubmit = (e) => {
  e.preventDefault();

  console.log("FORM SUBMITTED");
  console.log("editingTask:", editingTask);
  console.log("title:", title);
  console.log("description:", description);

  if (editingTask) {
    console.log("UPDATE MODE");

    onUpdateTask(editingTask._id, {
      title,
      description
    });
  } else {
    console.log("ADD MODE");
  }
};
  return (
    <form onSubmit={handleSubmit}>
      <input
        className="form-control mb-2"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
      />

      <textarea
        className="form-control mb-2"
        value={description}
        onChange={(e)=>setDescription(e.target.value)}
      />

      <button className="btn btn-primary">

        {editingTask
          ? "Update Task"
          : "Add Task"}

      </button>

    </form>
  );
}

export default TaskForm;
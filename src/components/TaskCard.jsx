function TaskCard({
    task,
    onDelete,
    onToggle,
    onEdit
}) {

    return (
        <div className="col-md-4 mb-4">

            <div className="card shadow-sm h-100">

                <div className="card-body">

                    <h5>{task.title}</h5>

                    <p>{task.description}</p>

                    <span
                        className={
                            task.status === "Completed"
                                ? "badge bg-success"
                                : "badge bg-warning text-dark"
                        }
                    >
                        {task.status}
                    </span>

                    <div className="mt-3">
                        <button
                            className="btn btn-primary btn-sm me-2"
                            onClick={() => onEdit(task)}
                        >
                            Edit
                        </button>
                        <button
                            className="btn btn-success btn-sm me-2"
                            onClick={() => onToggle(task._id)}
                        >
                            Toggle
                        </button>

                        <button
                            className="btn btn-danger btn-sm"
                            onClick={() => onDelete(task._id)}
                        >
                            Delete
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default TaskCard;
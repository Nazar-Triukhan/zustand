import useTaskStore from "../store/taskStore"

function TaskItem ({task}) {

    // const deleteTask = useTaskStore(state => state.deleteTask)
    // const toggleTask = useTaskStore(state => state.toggleTask)

    const {deleteTask,toggleTask } = useTaskStore((state) => state)
  
    return (
        
        <li className="task-item">
            <div className="task-info">
                <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)}/>
                <p className={task.completed? 'completed': ''}>{task.title}</p>
            </div>
            <button onClick={() => deleteTask(task.id)} className="btn-delete" type="button">delete</button>
        </li>
    )
}

export default TaskItem
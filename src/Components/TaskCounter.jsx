import useTaskStore from "../store/taskStore"

function TaskCounter () {

    const tasks = useTaskStore(state => state.tasks)
    const completedTask = tasks.filter((task) => task.completed)


    return (
        <div className="total-counter">
            <p>Total task: <span>{tasks.length}</span></p>
            <p>Completed: <span>{completedTask.length}</span></p>
        </div>
    )
}

export default TaskCounter
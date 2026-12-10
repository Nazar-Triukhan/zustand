import TaskItem from "./TaskItem"
import useTaskStore from "../store/taskStore";

function TaskList () {

    const tasks = useTaskStore((state) =>  state.tasks)
    const filter = useTaskStore(state => state.filter)
    
    let filteredTask = tasks

    if(filter === 'Active') {
        filteredTask = tasks.filter(item => !item.completed)
    }

    if(filter === 'Completed') {
        filteredTask = tasks.filter(item => item.completed)
    }



    return (
        <ul className="task-list">
            {
                filteredTask.map((task) => {
                    return (
                        <TaskItem key={task.id} task={task}/>
                    )
                })
            }
        </ul>
    )
}

export default TaskList
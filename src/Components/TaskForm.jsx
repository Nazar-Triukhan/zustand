import { useState } from "react"
import { nanoid } from "nanoid"
import useTaskStore from "../store/taskStore"

function TaskForm () {

    const [title, setTitle] = useState('')

    const addTask = useTaskStore((state) => state.addTask)

    const handelSubmit  = (e) => {
        e.preventDefault()

        const newTask = {
            id: nanoid(), 
            title, 
            completed: false, 
        }
        
        addTask(newTask)

        setTitle('')
    }

    return (
        <form className="task-form" onSubmit={handelSubmit}>
            <input type="text" placeholder="Create task" value={title} onChange={(e) => setTitle(e.target.value)}/>
            <button type="submit">add Task</button>
        </form>
    )
}

export default TaskForm

import './App.css'

import TaskForm from './Components/TaskForm'
import Filter from './Components/Filter'
import TaskList from './Components/TaskList'
import TaskCounter from './Components/TaskCounter'

function App() {


  return (
    <>
      <div className='app'>
        <header className='header'>
          <h1>Task Manager</h1>
          <p>App create task</p>
        </header>
        <main className='container'>
          <TaskForm />
          <TaskCounter />
          <Filter />
          <TaskList />
        </main>
      </div>
    </>
  )
}

export default App

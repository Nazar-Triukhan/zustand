import { create } from "zustand";

const useTaskStore = create((set) => ({
    filter: 'All', 
    tasks: [
  { id: 1, title: "Вивчити React", completed: true },
  { id: 2, title: "Виконати домашнє завдання", completed: false },
  { id: 3, title: "Створити компонент", completed: true },
  { id: 4, title: "Розібратися із Zustand", completed: false },
  { id: 5, title: "Повторити JavaScript", completed: false },
  { id: 6, title: "Створити ToDo List", completed: true },
  { id: 7, title: "Вивчити useContext", completed: false },
  { id: 8, title: "Зробити мініпроєкт", completed: false }
], 

addTask: (newTask) => set((state) => ({
    tasks: [...state.tasks , newTask]
})), 

deleteTask: (taskId) => set((state) => ({
    tasks: state.tasks.filter((item) => item.id !== taskId)
})), 

toggleTask: (taskId) => set((state) => ({
    tasks: state.tasks.map((task) => task.id === taskId ? {...task, completed: !task.completed} : task)
})), 

setFilter: (newText) => set(() => ({
    filter: newText
})), 


}))

export default useTaskStore
import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { FaRegEdit } from "react-icons/fa";
import { FaDeleteLeft } from "react-icons/fa6";

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showfinished, setshowFinished] = useState(true)

useEffect(() => {
  try {
    const todostring = localStorage.getItem("todos")
    if (todostring && todostring !== "undefined") {
      const todos = JSON.parse(todostring)
      setTodos(todos)
    }
  } catch (error) {
    console.error("Invalid todos in localStorage, clearing it.", error)
    localStorage.removeItem("todos")
  }
}, [])

  const savetodo = (newTodos) => {
    localStorage.setItem("todos", JSON.stringify(newTodos))
  }

  const HandleAdd = () => {
    const updated = [...todos, { id: uuidv4(), todo, isCompleted: false }]
    setTodos(updated)
    setTodo("")
    savetodo(updated)
  }

  const HandleChange = (e) => {
    setTodo(e.target.value)
  }

  const HandleEdit = (e, id) => {
    let itemToEdit = todos.find(item => item.id === id);
    setTodo(itemToEdit.todo);
    let remainingTodos = todos.filter(item => item.id !== id);
    setTodos(remainingTodos);
    savetodo(remainingTodos)
  }

  const HandleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    })
    setTodos(newTodos)
    savetodo(newTodos)
  }

  const HandleCheckbox = (e) => {
    let id = e.target.name
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newTodos = [...todos]
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos)
    savetodo(newTodos)
  }

  const togglefinished = () => {
    setshowFinished(!showfinished)
  }

  return (
    <>
      <Navbar />
      <div className="container flex flex-col items-center font-normal m-auto bg-violet-200 p-4 rounded-2xl md:w-1/2 min-h-[85vh]">
        <h1 className='font-bold text-3xl pb-4 italic text-center'>Manange your Todos at one place</h1>
        <div className="addTodos flex gap-2 w-full">
          <input onChange={HandleChange} value={todo} className='text-lg w-full bg-violet-100 rounded-2xl focus:border-none focus:outline-none' type="text" placeholder='  Add Your Todo' />
          <button onClick={HandleAdd} disabled={todo.length < 3} className='cursor-pointer w-50 bg-violet-400 hover:bg-violet-500 p-4 rounded-2xl text-lg font-bold'>Save</button>
        </div>
        <div className="flex flex-col justify-center items-center w-full mt-5">
          <div className='h-[1px] bg-black opacity-15 w-full my-2 md:mx-auto rounded-full'></div>
          <div className='flex gap-2 self-start'>
            
            <input onChange={togglefinished} className='flex' type="checkbox" checked={showfinished} /> <p>Show Finished</p>
          </div>
          <div className='h-[1px] bg-black opacity-15 w-full my-2 md:mx-auto rounded-full'></div>
          <h1 className='text-2xl font-bold'>Your Todos</h1>
          <div className="todos w-full">
            {todos.length === 0 && <div className='m-3 font-bold'>No Todos To Display</div>}
            {todos.map((item => {
              return (showfinished || !item.isCompleted) &&
                <div key={item.id} className="todo flex justify-between items-center w-full my-2">
                  <div className="flex items-center gap-2 w-1/2">
                    <input name={item.id} onChange={HandleCheckbox} type="checkbox" />
                    <p className={`break-words whitespace-normal w-[250px] px-1 ${item.isCompleted ? "line-through text-gray-500" : ""}`}>{item.todo}</p>
                  </div>
                  <div className="flex gap-3 items-center">
                    <button onClick={(e) => { HandleEdit(e, item.id) }} className='cursor-pointer bg-violet-400 hover:bg-violet-300 p-3 rounded-2xl font-bold flex items-center justify-center'><FaRegEdit /></button>
                    <button onClick={(e) => { HandleDelete(e, item.id) }} className='cursor-pointer bg-violet-400 hover:bg-violet-500 p-3 rounded-2xl font-bold flex items-center justify-center'><FaDeleteLeft /></button>
                  </div>
                </div>
            }))}
          </div>
        </div>
      </div>
    </>
  )
}

export default App

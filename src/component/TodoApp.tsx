import { useEffect, useState } from "react";
import TodoList from "./TodoList";
export interface Todo{
    id:number;
    text:string;
    completed:boolean;
}
export default function TodoApp() {
    const [todos,setTodos]=useState<Todo[]>([])
    const [input,setInput]=useState("")
    //Load tu local storage
    useEffect(()=>{
        const saved=localStorage.getItem("todos")
        if(saved){
            setTodos(JSON.parse(saved))
        }
    },[])
    //Lua vao local storage
    useEffect(()=>{
        localStorage.setItem("todos",JSON.stringify(todos))
    },[todos])
    //Them
    const addTodo=()=>{
        if(!input.trim()){
            return
        }
        const newTodo:Todo={
            id:Date.now(),
            text:input.trim(),
            completed:false
        }
        setTodos([...todos,newTodo])
        setInput("")
    }
    //Danh dau hoan thanh
    const toggleComplete=(id:number)=>{
        setTodos(todos.map(todo=>
            todo.id===id?{...todo,completed:!todo.completed}:todo
        ))
    }
    //Xoa
    const deleteTodo=(id:number)=>{
        setTodos(todos.filter(todo=>todo.id!==id))
    }
    const updateTodo=(id:number,newText:string)=>{
        setTodos(todos.map(todo=>
            todo.id===id?{...todo,text:newText}:todo
        ))
    }
  return (
    <div className="flex justify-center items-center min-h-screen bg-pink-200">
        <div className="bg-pink-500 text-white w-[400px] p-6 shadow-lg/30">
            <h1 className="text-2xl font-bold ">Todo List</h1>
             <p className="mb-4">Get things done,one item at a time</p>
            <hr className="mb-4"/>
            <TodoList
            todos={todos}
            toggleComplete={toggleComplete}
            deleteTodo={deleteTodo}
            updateTodo={updateTodo}
            />
           <div className="indent-[30%] mt-2">Move Done item at the end</div>
            <div className="flex mt-4 bg-stone-50">
                <input className="flex-1  text-black" 
                type="text"
                value={input}
                onChange={(e)=>setInput(e.target.value)}
                onKeyDown={(e)=>e.key==="Enter"&& addTodo()}
                />
                <button className="bg-pink-700 px-4 py-2 hover:bg-pink-800"
                onClick={addTodo}>
                    Add
                </button>
            </div>
        </div>
    </div>
  )
}

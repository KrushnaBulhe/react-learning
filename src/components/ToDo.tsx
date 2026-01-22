
import { useState } from "react"

interface Todo {
    id : number ;
    task : string ;
    completed : boolean
}

const ToDo = () => {

  const [todo , setTodo] = useState<Todo[]>([]);

  const addToDo = (task:string) => {
    const newTodo : Todo = {
        id : todo.length + 1 ,
        task ,
        completed : false
    }

    setTodo(prevTodos=>[...prevTodos , newTodo])

  }

  return (
    <div>
        <h2>ToDo Application</h2>
        <button onClick={()=>addToDo('New ToDo')}>Add ToDo</button>

        <ul>
            {todo.map(todo => 
                <li key={todo.id}>{todo.task} {todo.completed ? ('completed') : ' '}</li>
            )}
        </ul>
    </div>
  )
}

export default ToDo
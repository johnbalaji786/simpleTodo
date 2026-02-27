
import { useState } from "react"
import { Link, Outlet, useLoaderData } from "react-router-dom";

const Todos = () => {
    //const [todos, setTodos] = useState('');

    const todos = useLoaderData();
    console.log(todos);
  return (
      <div>
          
          <h1 className="text-3xl">Todos</h1>
          {
              todos.length == 0 ? (
                  <>
                   <p className="rext sm p-2">No Todos Found</p>
                   <button className="border p-1 text-sm px-2 hover:bg-gray-300 hover:cursor-pointer">Create Todo</button>
                  </>
                 
                  
              ) :
                  (
                    <div className="flex flex-row gap-10">
                            <ul className="space-y-3 list-disc pl-10 mt-4">
                                {
                                    todos
                                        .map(todo => (
                                            <li key={todo.id}>   <Link
                                                    className="text-blue-600 underline hover:text-blue-800"
                                                    to={`/dashboard/todos/todo/${todo.id}`}
                                                >
                                                    {todo.title}
                                                </Link>
                                            
                                            </li>
                                        ))
                                }
                          </ul>
                          <Outlet/>
                        </div>
              )
              
                  
          }
      
      
      </div>
      
  )
}

export default Todos
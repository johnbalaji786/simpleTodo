import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home'
import Register from "./pages/Register"
import Login from './pages/Login'
import HomeWarpper from './wrappers/HomeWarpper'
import ErrorPage from './pages/ErrorPage'
import Dashboard from './pages/Dashboard'
import { ToastContainer } from 'react-toastify'
import Stats from './pages/Stats'
import Todos from './pages/Todos'
import Todo from './components/Todo'
import todosLoader from './loader/unit/todos'
import todoLoader from './loader/unit/todo'


const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomeWarpper />,
      children: [
        {
          path: "",
          element: <Home />
        },
        {
          path: "register",
          element: <Register />
        },
        {
          path: "login",
          element: <Login />
        },
      ],
      errorElement: <ErrorPage />

    },
    {
      path: "/dashboard",
      element: <Dashboard />,
      children: [
        {
          path: "",
          element: <Stats />
        },
        {
          path: "todos",
          element: <Todos />,
          loader: todosLoader,
          hydrateFallbackElement: <p className="text-xl">Loading todos...</p>,
          children: [
              {
              path: "todo/:id",
              element: <Todo />,
              loader: todoLoader,
              hydrateFallbackElement: <p className="text-xl">Loading todo...</p>
            }
          ]
        }
      ]
    }

  ]);
  return (
       <>
      <ToastContainer
        hideProgressBar={true}
        autoClose={2500}
      />
      <RouterProvider
        router={router}
      />
    </>
  )
}

export default App
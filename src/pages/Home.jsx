import { Link } from "react-router-dom"

const Home = () => {
  return (
      <div>
            <h1 className="text-3xl p-4">
                Welcome to my React Router App
            </h1>
            <p className="p-4">
                This is the home page of my React Router App. You can navigate to the register and login pages using the links in the header.
          </p>
          <div className="p-4 flex flex-row gap-5">
              
              <Link className="hover:text-red-700 hover:border hover: border-2 hover: p-2" to="/register" >Register</Link>
              
            <Link className="hover:text-red-700 hover:border hover: border-2 hover: p-2" to="/login">Login</Link>
            </div>
    </div>
    )
}

export default Home
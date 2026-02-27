import { Outlet } from "react-router-dom"
import NavigationBar from "../components/NavigationBar"

const HomeWarpper = () => {


  return (
     
    <>
       <NavigationBar />
            <Outlet />
        </>
    )
}

export default HomeWarpper
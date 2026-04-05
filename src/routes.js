
import Home from "./Pages/Home";
import { createBrowserRouter } from "react-router-dom";

const routes =createBrowserRouter([
    {
        path:"/",
        element:<Home/>,
        children:[
            {path:"home",element:""}
        ]
    }
])

export default routes;
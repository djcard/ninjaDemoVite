import { createBrowserRouter } from "react-router";
import Welcome from "./components/KIM/Welcome";
import { Welcome2 } from "./components/KIM/Welcome2";
//import permissionsRouter from "@djcard/kim_permissions/router"; //Demo Purposes

    let allRoutes =  [
        {Component:Welcome, children:[
            {index:true,Component:Welcome2},
            {path:"/booyeah",element:<div>Now in Booyeah</div>}
        ]},
        
    ] 
	
	//import and concat other routers like allRoutes.concat(permissionsRouter)

export default createBrowserRouter(allRoutes);
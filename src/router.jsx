import { createBrowserRouter } from "react-router";
import Welcome from "./components/KIM/Welcome";
import { Welcome2 } from "./components/KIM/Welcome2";
import NinjaWelcome from "./components/ninja_app/Wrapper";
import StudentList from "./components/ninja_app/Students";
import LevelBoard from "./components/ninja_app/LevelBoard";
import StudentForm from "./components/ninja_app/StudentForm";
//import permissionsRouter from "@djcard/kim_permissions/router"; //Demo Purposes

    let allRoutes =  [
        {Component:Welcome, children:[
            {path:"/",Component:NinjaWelcome,children:[
                {index:true,Component:LevelBoard},
                {path:"/",Component:LevelBoard},
                {path:"/students",Component:StudentList,children:[
                    {path:":id",Component:StudentForm}
                ]}
            ]},
            
        ]}
    ]
	
	//import and concat other routers like allRoutes.concat(permissionsRouter)

export default createBrowserRouter(allRoutes);
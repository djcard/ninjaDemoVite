import { createBrowserRouter } from "react-router";
import Welcome from "./components/KIM/Welcome";
import { Welcome2 } from "./components/KIM/Welcome2";
import financeRouter from "@djcard/kim_finance/router";
import permissionsRouter from "@djcard/kim_permissions/router";

    let allRoutes =  [
        {Component:Welcome, children:[
            {index:true,Component:Welcome2},
            {path:"/booyeah",element:<div>Now in Booyeah</div>}
        ]},
        
    ] 
//}

export default createBrowserRouter(allRoutes.concat(financeRouter).concat(permissionsRouter));
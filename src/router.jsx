import { createBrowserRouter } from "react-router";
import Welcome from "./components/KIM/Welcome";
import financeRouter from "@djcard/kim_finance/router";
import permissionsRouter from "@djcard/kim_permissions/router";

    let allRoutes =  [
        {path:"/",element:<Welcome />},
        {path:"/booyeah",element:<div>Now in Booyeah</div>},
    ] 
//}

export default createBrowserRouter(allRoutes.concat(financeRouter).concat(permissionsRouter));
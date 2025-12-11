import Watcher from "./Watcher";
import { Outlet } from "react-router";




function App() {
  return (

    <div className="Container">
        <Watcher />
        <Outlet />
    </div>
  );
}

export default App;

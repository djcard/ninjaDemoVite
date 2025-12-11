import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { obtainSkills, obtainStudents, obtainStudentSkills } from "../../containers/ninja_app/ninjaMethods";

const Watcher = () => {
    let dispatch = useDispatch();
    useEffect(()=>{
        obtainStudents(dispatch);
        obtainSkills(dispatch);
        obtainStudentSkills(dispatch);
        //setStudents(allStudents());
        //setSkills(allSkills());
        //setStudentSkills(allStudentSkills());
      },[])

      return <div style={{display:"none"}}>Watcher</div>
}

export default Watcher;
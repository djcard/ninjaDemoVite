import { useSelector } from "react-redux";
import { NavLink, Outlet } from "react-router";

const Students = () => {
    let students = useSelector((state)=>state.ninja.students) || [];
  return <div>
    <h2>Student Roster</h2>
    <div className="row">
        <div className="col-3">
            <ul>
                {students?.map((student)=>{
                    let link = `/students/${student.id}`;
                    return <li key={student.id}>
                        <NavLink to={link}> {student.firstname} {student.lastname}</NavLink>
                         
                    </li>
                })}
            </ul>
        </div>
        <div className="col-9">
            <Outlet />
        </div>
    
    </div>
    </div>
}

export default Students;
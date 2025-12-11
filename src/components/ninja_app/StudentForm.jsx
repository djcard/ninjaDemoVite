import { useSelector } from "react-redux";
import { useParams } from "react-router";

const StudentForm = () => {
    let params = useParams();
    let students = useSelector((state)=>state.ninja.students) || [];
    let student = students.filter((item)=>{
        return item.id.toString()===params.id;
    })
    console.dir(student);
    return <div>Student Form for {student[0].firstname} {student[0].lastname} </div>
}

export default StudentForm;
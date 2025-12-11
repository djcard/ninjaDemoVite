import Table from "react-bootstrap/Table";
import SkillCell from "./SkillCell";
import { useSelector } from "react-redux";
import { isolateStudentResults } from "../../containers/ninja_app/ninjaMethods";
import { NavLink } from "react-router";
const createSkillCells = (student, skills, studentSkills) => {
    console.dir(student);
    console.dir(studentSkills);
    let studentResults = isolateStudentResults(student.id, studentSkills);
    let cells= skills.map((skill)=>{
        return <SkillCell score={Object.hasOwn(studentResults,skill.code) ? studentResults[skill.code] : ""} />
    });

    let finalScore = studentSkills.filter((item)=>{
        return item.studentId===student.id;
    }).reduce((acc,cur)=>{
        return cur.skillLevel < acc ? cur.skillLevel : acc;
    },10);
    cells.push(<SkillCell score={finalScore > 6 ? 0 : finalScore} />)
    return cells;
}


const LevelBoard = () => {
    let students = useSelector((state)=>state.ninja.students) || [];
    let skills = useSelector((state)=>state.ninja.skills)  || [];
    let studentSkills = useSelector((state)=>state.ninja.studentSkills)  || [];

    return (
        <Table bordered>
        <thead>
            <tr>
                <th>
                    <NavLink to="/students">
                    Student Name
                    </NavLink>
                    
                </th>
                {
                    skills?.map((skill,idx)=>{
                       return <th key={idx}>{skill.name}</th>
                    })
                }
                <th>Final Level</th>
            </tr>
        </thead>
        <tbody>
        {
            students?.map((student)=>{
                let cells = [<td>{student.firstname}</td>];
                let moreCells = createSkillCells(student, skills, studentSkills);

                return <tr key={student.FIRSTNAME}>
                    {cells.concat(moreCells)}

                </tr>
            })
        }
        </tbody>
    </Table>)
}

export default LevelBoard;
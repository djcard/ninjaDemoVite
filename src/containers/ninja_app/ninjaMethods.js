import { doObtainSkills, doObtainStudents, doObtainStudentSkills } from "../../services/ninja";
import { updateNinja } from "../../slices/ninjaSlice";

export const obtainStudents = (dispatch)=>{
    doObtainStudents( 
        (evt)=>processObtainStudents(dispatch, evt), 
        (evt)=>failObtainStudents(dispatch, evt)
    );
}

const processObtainStudents = (dispatch, evt) =>{
    console.dir(evt);
    dispatch(updateNinja({students:evt.data.data}));
}

const failObtainStudents = (dispatch, evt) =>{
    console.dir(evt);
    //dispatch(updateNinja({students:evt.data.data}));
}

export const obtainSkills = (dispatch)=>{
    doObtainSkills( 
        (evt)=>processObtainSkills(dispatch, evt), 
        (evt)=>failObtainSkills(dispatch, evt)
    );
}

const processObtainSkills = (dispatch, evt) =>{
    console.dir(evt);
    dispatch(updateNinja({skills:evt.data.data}));
}

const failObtainSkills = (dispatch, evt) =>{
    console.dir(evt);
}

export const obtainStudentSkills = (dispatch)=>{
    doObtainStudentSkills( 
        (evt)=>processObtainStudentSkills(dispatch, evt), 
        (evt)=>failObtainStudentSkills(dispatch, evt)
    );
}

const processObtainStudentSkills = (dispatch, evt) =>{
    console.dir(evt);
    dispatch(updateNinja({studentSkills:evt.data.data}));
}

const failObtainStudentSkills = (dispatch, evt) =>{
    console.dir(evt);
}



export const isolateStudentResults = (studentId, studentSkills) => {
    let retme = {};
    studentSkills?.filter((studentSkill)=>{
        return studentSkill.studentId===studentId;
    })
    .forEach((studentSkill)=>{
        retme[studentSkill.skillCode]=studentSkill.skillLevel;
    });
    return retme;
}
import kimaxios from "/src/containers/kimaxios.js";
import {apiURL} from "/src/utilities/utilityFunctions";


export const doObtainStudents = ( callBack,Fail) => {
    kimaxios.get(apiURL() + "/ninja_api/students").then((evt)=>callBack( evt)).catch((evt)=>Fail( evt));
};

export const doObtainSkills = ( callBack,Fail) => {
    kimaxios.get(apiURL() + "/ninja_api/skills").then((evt)=>callBack( evt)).catch((evt)=>Fail( evt));
};

export const doObtainStudentSkills = ( callBack,Fail) => {
    kimaxios.get(apiURL() + "/ninja_api/students/skills").then((evt)=>callBack( evt)).catch((evt)=>Fail( evt));
};
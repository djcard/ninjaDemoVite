import { useDispatch, useSelector } from "react-redux";
import { updateAppSettings } from "/src/slices/foundationSlice";


let rem={};

const MessageBoard = () => {
    clearTimeout(rem);
    let dispatch = useDispatch();
    let dismissButton = <span onClick={()=>dispatch(updateAppSettings({message:""}))} title="Dismiss"> X </span>;
    let msg = useSelector((state)=>state.appSettings ? state.appSettings?.message : ""); 
    rem = setTimeout(()=>{
        dispatch(updateAppSettings({message:""}));
    },10000);
    return <div>{msg} {msg?.length ? dismissButton : null} &nbsp;</div>
}


export default MessageBoard;
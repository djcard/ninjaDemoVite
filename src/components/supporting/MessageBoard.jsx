
import { useDispatch, useSelector } from "react-redux";
import { updateAppSettings } from "/src/slices/foundationSlice"; 




const MessageBoard = () => {
    let dispatch = useDispatch();
    let dismissButton = <span onClick={()=>dispatch(updateAppSettings({message:""}))} title="Dismiss"> X </span>;

    let msg = useSelector(state => state.appSettings?.message ? state.appSettings.message : "");
    return <div>{msg} {msg?.length ? dismissButton : null} </div>
}

export default MessageBoard;
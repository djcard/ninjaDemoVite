import { useDispatch } from "react-redux";
import {useEffect} from 'react'
import { updateAppSettings } from "../slices/foundationSlice";


const KimWatcher = () => {
    const dispatch= useDispatch();

    useEffect(()=>{
        dispatch(updateAppSettings({
            apiURL: import.meta.env.VITE_API_URL
        }));
    },[])


     return <div style={{display:"none"}}>KimWatcher</div>
}
export default KimWatcher;

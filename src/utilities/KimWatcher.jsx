import { useDispatch } from "react-redux";
import {useEffect} from 'react'
import { updateAppSettings } from "../slices/foundationSlice";
import Spinner from "../components/supporting/Spinner";
import store from "../store";
import GenericModalDefault from "../components/supporting/GenericModalDefault";
const KimWatcher = () => {
    const dispatch= useDispatch();

    useEffect(()=>{
        dispatch(updateAppSettings({
            apiURL: import.meta.env.VITE_API_URL
        }));
    },[])

    store.components.loadingModule=Spinner;
    store.components.modalBaseModule=GenericModalDefault;

     return <div style={{display:"none"}}>KimWatcher</div>
}
export default KimWatcher;

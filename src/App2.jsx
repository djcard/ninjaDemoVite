import {useEffect,useState} from 'react';
import { loadNewMod } from './utilities/utilityFunctions';
import { store } from './store'; 
import { useSelector } from 'react-redux';
const App2 = ({width,height}) => {
const [WelcomeMod,setWelcomeMod] = useState(null);

const dispSpinner =  useSelector((state) =>state.appSettings.showSpinner);

const dispModal =  useSelector((state) =>state.appSettings?.showDefaultModal);
  useEffect(()=>{
    //URLTokenInterpreter();
    loadNewMod(import.meta.env.VITE_WELCOME_MOD_NAME,(mod)=>{setWelcomeMod(mod)});
    loadNewMod(import.meta.env.VITE_MODAL_MODULE_NAME,(mod)=>{store.components.modalBaseModule = mod.default});
    loadNewMod(import.meta.env.VITE_LOADING_MODULE_NAME,(mod)=>{store.components.loadingModule = mod.default});
    //eslint-disable-next-line
},[]);

let newMod = WelcomeMod ? <WelcomeMod.default width={width} height={height} /> : null;

  let modal = dispModal && store.components?.modalBaseModule ? <store.components.modalBaseModule triggerName="showDefaultModal"/> : null;
  let spinner = dispSpinner && store.components?.loadingModule ? <store.components.loadingModule /> : null;

  return (
    <div style={{width:width,height:height}}>
      {modal}
      {spinner}
      {newMod}
    </div>
  );
};
export default App2;
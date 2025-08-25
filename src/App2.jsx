import {useEffect,useState} from 'react';
import { loadNewMod } from './utilities/utilityFunctions';
import { store } from './store'; 
import { useSelector } from 'react-redux';
import { RouterProvider } from 'react-router';
import router from './router.jsx';

const App2 = ({width,height}) => {
  //const [WelcomeMod,setWelcomeMod] = useState(null);
  const dispSpinner =  useSelector((state) =>state.appSettings.showSpinner);

  const dispModal =  useSelector((state) =>state.appSettings?.showDefaultModal);
    useEffect(()=>{
      //URLTokenInterpreter();
      loadNewMod(import.meta.env.VITE_MODAL_MODULE_NAME,(mod)=>{store.components.modalBaseModule = mod.default});
      loadNewMod(import.meta.env.VITE_LOADING_MODULE_NAME,(mod)=>{store.components.loadingModule = mod.default});
      //eslint-disable-next-line
  },[]);


  let modal = dispModal && store.components?.modalBaseModule ? <store.components.modalBaseModule triggerName="showDefaultModal"/> : null;
  let spinner = dispSpinner && store.components?.loadingModule ? <store.components.loadingModule /> : null;

  return (
    <div style={{width:width,height:height}}>
      {modal}
      {spinner}
      <RouterProvider router={router} />
    </div>
  );
};
export default App2;

import { useEffect } from 'react'
//import './App.css'
import KimWatcher from './utilities/KimWatcher'
import useWindowsDimensions from './components/supporting/UseWindowsDimensions';
import MediaQueryTool from './utilities/MediaQueryTool';
import { correctLocation } from "./containers/scripts";
import { useDispatch, useSelector } from 'react-redux';
import { updateAppSettings } from './slices/foundationSlice';
import { loadNewMod } from './utilities/utilityFunctions';
import store from './store';
import { RouterProvider } from 'react-router';
import router from './router.jsx';

function App() {
  const dispatch = useDispatch();
  const { height,width } = useWindowsDimensions();

  //Set up our starting route from the environment variable
  let startingRoute = import.meta.VITE_DEFAULT_ROUTE ? import.meta.VITE_DEFAULT_ROUTE : null;

  //Enforce HTTPS if not local
  let localSites = import.meta.env.VITE_LOCAL_SITES ? JSON.parse(import.meta.env.VITE_LOCAL_SITES) : [];
  let enforceHTTPS = Number.isInteger(parseInt(import.meta.env.VITE_ENFORCE_HTTPS)) ? parseInt(import.meta.env.VITE_ENFORCE_HTTPS) : true;
  if(enforceHTTPS){correctLocation( localSites )};
  
  
  //Set up some site wide settings
  useEffect(()=>{
    let orientation = width > height ? "landscape" : "portrait";
    dispatch(updateAppSettings({screenOrientation:orientation,pageWidth:width,pageHeight:height}));
},[width,height]);

//Load the spinner and the modal modules
useEffect(()=>{
  //URLTokenInterpreter();
  loadNewMod(import.meta.env.VITE_MODAL_MODULE_NAME,(mod)=>{store.components.modalBaseModule = mod.default});
  loadNewMod(import.meta.env.VITE_LOADING_MODULE_NAME,(mod)=>{store.components.loadingModule = mod.default});
  //eslint-disable-next-line
},[]);

//Variables to decide whether to show the spinner or the modal or not
const dispSpinner =  useSelector((state) =>state.appSettings.showSpinner);
const dispModal =  useSelector((state) =>state.appSettings?.showDefaultModal);


//Forward the user to the starting route if one is specified
useEffect(()=>{
  if(startingRoute){
    navigate(startingRoute, {replace:true});
  }
},[startingRoute]);

//Define our modal and spinner components if the modules are loaded
let modal = dispModal && store.components?.modalBaseModule ? <store.components.modalBaseModule triggerName="showDefaultModal"/> : null;
let spinner = dispSpinner && store.components?.loadingModule ? <store.components.loadingModule /> : null;


  return (
    <>
      <div style={{width:width,height:height}}>
      	<KimWatcher />
        {modal}
        {spinner}
        <RouterProvider router={router} />
		    <MediaQueryTool />
      </div>
    </>
  )
}

export default App

import { useState, useEffect } from 'react'
import './App.css'
import KimWatcher from './utilities/KimWatcher'
import useWindowsDimensions from './components/supporting/UseWindowsDimensions';
import MediaQueryTool from './utilities/MediaQueryTool';
import { correctLocation } from "./containers/scripts";
import { determineScreenOrientation } from './utilities/utilityFunctions';
import { useDispatch } from 'react-redux';
import { updateAppSettings } from './slices/foundationSlice';
import App2 from './App2';


function App() {
  let localSites = import.meta.env.VITE_LOCAL_SITES ? JSON.parse(import.meta.env.VITE_LOCAL_SITES) : [];
  let enforceHTTPS = Number.isInteger(parseInt(import.meta.env.VITE_ENFORCE_HTTPS)) ? parseInt(import.meta.env.VITE_ENFORCE_HTTPS) : true;
  const dispatch = useDispatch();
  if(enforceHTTPS){correctLocation( localSites )};
  
  const { height,width } = useWindowsDimensions();

  useEffect(()=>{
    let orientation = width > height ? "landscape" : "portrait";
    dispatch(updateAppSettings({screenOrientation:orientation,pageWidth:width,pageHeight:height}));
},[width,height]);
//width={width} height={height}
  return (
    <>
      <div>
      	<KimWatcher />
      	<App2  />
		    <MediaQueryTool />
      </div>
    </>
  )
}

export default App

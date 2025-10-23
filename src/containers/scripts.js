export const showStuff = () => {
    console.dir("This si on the console");
}

export const correctLocation = ( localSites ) =>{
    //eslint-disable-next-line
    if(location.protocol.substring(0,5)!=='https' && localSites.indexOf(location.hostname) ===-1){
        //eslint-disable-next-line
        location.href="https://" + location.hostname + ':' + location.port;
    }
};

export const fullScreen = () => {
    if(document.fullscreenElement){
        document.exitFullscreen();
    } else {
        document.getElementById(import.meta.env.VITE_ROOT_UUID).requestFullscreen();
    }
}
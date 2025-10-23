import { useDispatch } from "react-redux";
import { updateAppSettings } from "../slices/foundationSlice";

export const loadNewMod = (mod, callback) => {
    if(!mod) { return }
    console.dir("Trying to load " + mod);
    //const v = mod.indexOf("@djcard") > -1 
    //    ? import.meta.glob("/node_modules/**/**/*.jsx")
    //    : import.meta.glob("/src/**/*.jsx");
    /*let found = Object.keys(v).filter((item)=>{
        return item.toLowerCase().indexOf(mod.toLowerCase()) > -1;
    });

    if(found?.length) {
        console.dir("Found Has a length");
        import( found[0]  ).then(module => {
            console.dir("Inside the then");
            console.dir(module);
            /* @vite-ignore */
    //        callback(module)
    //    }).catch((err)=>{
    //        console.dir(err);
    //    });
    //}// else {
   //     console.dir(`Module ${mod} not found in /node_modules/**/**/*.jsx`);
        //const w = import.meta.glob("/**/*");
        //let localfound = Object.keys(w).filter((item)=>{
        //    return item.indexOf(mod) > -1;
        //});
       //if(localfound?.length) {
        //    import( localfound[0]  ).then(module => {
        //        callback(module)
        //    });
        //}
    //}*/
};

export const apiURL = (...args) => {
    //eslint-disable-next-line
    return import.meta.env.VITE_API_URL;
    /*return (store?.getState().appSettings?.apiURL?.length
        ? store?.getState().appSettings.apiURL
        :   import.meta.env.VITE_API_URL
            ? import.meta.env.VITE_API_URL
            : "");*/
};

export const determineScreenOrientation = (width,height) => {
    let orientation = width > height ? "landscape" : "portrait";
    const dispatch = useDispatch();
    dispatch(updateAppSettings({screenOrientation:orientation}));
};

export const openModal = (dispatch, componentName, title = '', footer = '', size='', triggerName="showDefaultModal") => {
    dispatch(updateAppSettings({modalModuleName:componentName,[triggerName]: true, modalTitle: title,modalFooterText:footer,size:size}));
};

export const showSpinner = ( dispatch ) => {
    dispatch(updateAppSettings({showSpinner:true}));
};

export const hideSpinner = ( dispatch ) =>{
    dispatch(updateAppSettings({showSpinner:false}));
};

export const createDictionary = (data, key,key2) => {
    let typeDict = {};
    //eslint-disable-next-line
    data?.map((item) => {
        typeDict[item[key]] = item;
        if(key2){typeDict[item[key2]]=item;}
    });
    return typeDict;
};

export const makeFormData = (data) => {
    let former = new FormData();
    for (let x in data) {
        if(data.hasOwnProperty(x)) {
            former.append(x, data[x]);
        }
    }
    return former;
};

export const lowerCaseKeys = (data) => {
    if (Array.isArray(data)) {
        let length = data.length;
        let tempArray = [];

        while (length--) {
            tempArray[length] = lowerCaseKeys(data[length]);
        }

        return tempArray;
    } else if (typeof data === 'object' && data !== null) {

        let keyList = Object.keys(data);
        let amountOfKeys = keyList.length;
        let newObject = {};

        while (amountOfKeys--) {
            let key = keyList[amountOfKeys];
            let newKey = key.toLowerCase();
            newObject[newKey] = data[key];

            if (Array.isArray(newObject[newKey]) || typeof newObject[newKey] === 'object') {
                newObject[newKey] = lowerCaseKeys(newObject[newKey]);
            }
        }

        return newObject;

    } else {
        return data;
    }
};

export const makeAppTopMod = (dispatch, mod) => {
    dispatch(updateAppSettings({appMainModuleName:mod}));
};

export const listenForEnter = (e,func) => {
    func = func ? func : ()=>{return "hi"};
    if (e.charCode === 13) {
        func(e);
    }
};

export const randNum = (min=1,max=99) => {
    return Math.floor(Math.random() * (max - min) ) + min;
};

export const contentURL = (...args) => {
    return import.meta.env.VITE_CONTENT_URL;
};

export const closeModal = (dispatch, triggerName="showDefaultModal") => {
    dispatch(updateAppSettings({[triggerName]:false,modalFooterText:"",modalTitle:null,modalModName:null}));
};

export const displayMessage = (dispatch, message) => {
    
    dispatch(updateAppSettings({message:message}));
    setTimeout(()=>{
        dispatch(updateAppSettings({message:""}));
    },10000);

}
import axios from 'axios';
import { apiURL } from '/src/utilities/utilityFunctions';
import store from '/src/store';
import { updateAppSettings } from '/src/slices/foundationSlice';


const kimaxios = axios.create({
    baseURL: apiURL(),
    timeout: 1000000,
    headers:{
        "OffsetTime":(new Date()).getTimezoneOffset()
    },
    params:{}
});

kimaxios.interceptors.request.use((request)=>{
  store.dispatch(updateAppSettings({showSpinner:true}));
    return request;
})

kimaxios.interceptors.response.use(
    (response) => {

      store.dispatch(updateAppSettings({showSpinner:false}));
      return response;
    },
    (error) => {
      console.dir(error);
      store.dispatch(updateAppSettings({showSpinner:false}));

      if (error.response) {
        // The request was made and the server responded with a status code
        console.error('Response error:', error.response.status, error.response.data);
      } else if (error.request) {
        // The request was made but no response was received
        console.error('Request error:', error.request);
      } else {
        // Something happened in setting up the request that triggered an error
        console.error('Error:', error.message);
      }
      return Promise.reject(error);
    }
  );

export default kimaxios;